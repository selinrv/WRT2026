// Resource route: GET /admin/export[?q=…] downloads the papers table as .xlsx.
// No default export, so React Router serves the loader's Response as-is.

// Excel refuses to open a file with a longer cell.
const MAX_CELL_LENGTH = 32767;

const COLUMNS = [
    { header: "ID", key: "id", width: 7 },
    { header: "Paper title", key: "paper_title", width: 50 },
    { header: "Author", key: "author", width: 24 },
    { header: "Email", key: "email", width: 30 },
    { header: "Co-authors", key: "co_authors", width: 36 },
    { header: "Organization", key: "organization", width: 36 },
    { header: "Status", key: "status", width: 34 },
    { header: "Notes / corrections", key: "notes", width: 50 },
    { header: "Submitted", key: "createdAt", width: 18, style: { numFmt: "yyyy-mm-dd hh:mm" } },
    { header: "Manuscript", key: "manuscript_link", width: 40 },
    { header: "License", key: "license_link", width: 40 },
];

const LINK_KEYS = ["manuscript_link", "license_link"];

function cellText(value) {
    if (value == null) return "";
    const text = String(value);
    return text.length > MAX_CELL_LENGTH ? text.slice(0, MAX_CELL_LENGTH) : text;
}

function linkCell(url) {
    const text = cellText(url);
    // Only make real web links clickable; anything else stays plain text.
    return /^https?:\/\//i.test(text) ? { text, hyperlink: text } : text;
}

export async function loader({ request }) {
    const { requireAdmin, listPapers } = await import("../data/admin.server");
    const { filterPapers } = await import("../data/paper-search.js");
    const { default: ExcelJS } = await import("exceljs");

    // Redirects to the login form when the session isn't an admin.
    await requireAdmin(request);

    const query = new URL(request.url).searchParams.get("q") || "";
    const papers = filterPapers(await listPapers(), query);

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "WRT2026 admin";
    workbook.created = new Date();

    const sheet = workbook.addWorksheet("Papers", {
        views: [{ state: "frozen", ySplit: 1 }],
    });
    sheet.columns = COLUMNS;

    for (const paper of papers) {
        const row = {};
        for (const { key } of COLUMNS) {
            if (key === "id") row.id = paper.id;
            else if (key === "createdAt") row.createdAt = paper.createdAt ? new Date(paper.createdAt) : null;
            else if (LINK_KEYS.includes(key)) row[key] = paper[key] ? linkCell(paper[key]) : "";
            else row[key] = cellText(paper[key]);
        }
        sheet.addRow(row);
    }

    const header = sheet.getRow(1);
    header.font = { bold: true, color: { argb: "FFFFFFFF" } };
    header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1C63FF" } };
    header.alignment = { vertical: "middle" };
    header.height = 22;

    sheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return;
        row.alignment = { vertical: "top", wrapText: true };
        for (const key of LINK_KEYS) {
            const cell = row.getCell(key);
            if (cell.hyperlink) cell.font = { color: { argb: "FF1C63FF" }, underline: true };
        }
    });

    sheet.autoFilter = {
        from: { row: 1, column: 1 },
        to: { row: 1, column: COLUMNS.length },
    };

    const buffer = await workbook.xlsx.writeBuffer();
    const date = new Date().toISOString().slice(0, 10);
    const filename = `wrt2026-papers${query.trim() ? "-filtered" : ""}-${date}.xlsx`;

    return new Response(buffer, {
        headers: {
            "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": `attachment; filename="${filename}"`,
            "Cache-Control": "no-store",
        },
    });
}
