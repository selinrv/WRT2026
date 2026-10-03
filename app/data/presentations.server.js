import { appendFile, mkdir, readdir, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Kept outside public/ so uploaded slides are not downloadable by anyone who
// guesses the predictable filename before the talk.
export const PRESENTATION_DIR = path.join(process.cwd(), "uploads", "presentations");
export const MAX_PRESENTATION_BYTES = 100 * 1024 * 1024;
export const PRESENTATION_EXT = [".ppt", ".pptx", ".pdf"];

// "<day>_<start>_<title>" — e.g. 6_10.20_Handheld_Laser_Beam_Welding_and_its…
// Only letters, digits and a few safe punctuation marks survive from the title.
export function presentationBaseName(dayNumber, start, title) {
    const safeTitle = title
        .normalize("NFKC")
        .replace(/[\/]/g, "-")
        .replace(/[^\p{L}\p{N} ._()+-]/gu, "")
        .trim()
        .replace(/\s+/g, "_")
        .slice(0, 150);
    return `${dayNumber}_${start}_${safeTitle}`;
}

// Saves the file under the slot's name. A re-upload replaces the previous one,
// including a copy saved with a different extension (e.g. .ppt → .pptx).
export async function savePresentation(file, baseName, uploadedBy) {
    const ext = path.extname(file.name).toLowerCase();
    const filename = baseName + ext;
    await mkdir(PRESENTATION_DIR, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    const tmp = path.join(PRESENTATION_DIR, `.${filename}.${Date.now()}.tmp`);
    await writeFile(tmp, buffer);

    for (const existing of await readdir(PRESENTATION_DIR)) {
        if (existing !== filename && PRESENTATION_EXT.some((e) => existing === baseName + e)) {
            await unlink(path.join(PRESENTATION_DIR, existing));
        }
    }
    await rename(tmp, path.join(PRESENTATION_DIR, filename));

    // Any registrant can upload to any slot, so keep a record of who sent what.
    const entry = {
        at: new Date().toISOString(),
        email: uploadedBy,
        filename,
        originalName: file.name,
        size: file.size,
    };
    await appendFile(path.join(PRESENTATION_DIR, "uploads.log"), JSON.stringify(entry) + "\n");

    return { filename };
}
