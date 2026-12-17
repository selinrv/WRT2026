import { randomUUID } from "node:crypto";
import { link, mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Review reports uploaded from the admin panel. They live outside public/, and
// vite.config.js denies this folder to the dev server, so the admin-only
// /admin/reviews/:paperId/:number route is the only way to download one.
export const REVIEWS_DIR = path.join(process.cwd(), "uploads", "reviews");
export const MAX_REVIEW_BYTES = 25 * 1024 * 1024;
export const REVIEW_EXT = ".docx";

const REVIEW_FILE_RE = /^([1-9]\d*)_review_([1-9]\d*)\.docx$/;

// Every .docx is a zip archive, so a real one starts with "PK\x03\x04".
const ZIP_MAGIC = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

export function reviewFilename(paperId, number) {
    return `${paperId}_review_${number}${REVIEW_EXT}`;
}

async function reviewNames() {
    try {
        return await readdir(REVIEWS_DIR);
    } catch (error) {
        if (error.code === "ENOENT") return [];
        throw error;
    }
}

// Map of paper id → [{ number, uploadedAt }], each list in upload order.
export async function listReviewsByPaper() {
    const byPaper = new Map();

    await Promise.all(
        (await reviewNames()).map(async (name) => {
            const match = REVIEW_FILE_RE.exec(name);
            if (!match) return;

            let mtime;
            try {
                ({ mtime } = await stat(path.join(REVIEWS_DIR, name)));
            } catch (error) {
                if (error.code === "ENOENT") return; // removed since readdir
                throw error;
            }

            const paperId = Number(match[1]);
            if (!byPaper.has(paperId)) byPaper.set(paperId, []);
            byPaper.get(paperId).push({ number: Number(match[2]), uploadedAt: mtime.toISOString() });
        })
    );

    for (const reviews of byPaper.values()) reviews.sort((a, b) => a.number - b.number);
    return byPaper;
}

async function highestReviewNumber(paperId) {
    let highest = 0;
    for (const name of await reviewNames()) {
        const match = REVIEW_FILE_RE.exec(name);
        if (match && Number(match[1]) === paperId) highest = Math.max(highest, Number(match[2]));
    }
    return highest;
}

// Checks an uploaded file. Returns { buffer } when it's usable, otherwise
// { error } with a message for the admin.
export async function readReviewUpload(file) {
    if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
        return { error: "Please choose a file to upload." };
    }
    if (path.extname(file.name).toLowerCase() !== REVIEW_EXT) {
        return { error: "Reviews must be Word documents (.docx)." };
    }
    if (file.size > MAX_REVIEW_BYTES) {
        return { error: "File is too large (max 25 MB)." };
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!buffer.subarray(0, ZIP_MAGIC.length).equals(ZIP_MAGIC)) {
        return { error: "That file isn't a valid .docx document." };
    }
    return { buffer };
}

// Saves the buffer as the paper's next review: <id>_review_1.docx, then _2, …
// Numbering continues after the highest existing number, so a gap left by a
// removed file is never reused.
export async function saveReview(paperId, buffer) {
    await mkdir(REVIEWS_DIR, { recursive: true });

    // Write under a temporary name first, so a failed write never leaves a
    // half-written file under a real review number.
    const tmp = path.join(REVIEWS_DIR, `.${paperId}_review.${randomUUID()}.tmp`);
    await writeFile(tmp, buffer);

    try {
        let number = (await highestReviewNumber(paperId)) + 1;
        // link() refuses to replace an existing file, so two uploads racing for
        // the same number can't overwrite each other; the loser takes the next one.
        for (let attempt = 0; attempt < 20; attempt++, number++) {
            const filename = reviewFilename(paperId, number);
            try {
                await link(tmp, path.join(REVIEWS_DIR, filename));
                return { number, filename };
            } catch (error) {
                if (error.code !== "EEXIST") throw error;
            }
        }
        throw new Error(`Could not find a free review number for paper ${paperId}.`);
    } finally {
        await unlink(tmp).catch(() => {});
    }
}

// Deletes one review file. Returns false when it was already gone.
export async function deleteReview(paperId, number) {
    try {
        await unlink(path.join(REVIEWS_DIR, reviewFilename(paperId, number)));
        return true;
    } catch (error) {
        if (error.code === "ENOENT") return false;
        throw error;
    }
}

// The paper's highest-numbered review as { number, filename, content }, or
// null when none has been uploaded.
export async function latestReview(paperId) {
    const number = await highestReviewNumber(paperId);
    if (number === 0) return null;

    const content = await readReview(paperId, number);
    return content ? { number, filename: reviewFilename(paperId, number), content } : null;
}

// The stored file's contents, or null when that review doesn't exist.
export async function readReview(paperId, number) {
    try {
        return await readFile(path.join(REVIEWS_DIR, reviewFilename(paperId, number)));
    } catch (error) {
        if (error.code === "ENOENT") return null;
        throw error;
    }
}
