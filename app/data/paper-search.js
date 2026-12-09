// The admin dashboard's search box. Shared by the dashboard (to filter the
// table) and the xlsx export (to export the same rows), so a filtered export
// always matches what's on screen. Not a *.server.js file — it must reach the
// browser too.
const SEARCHABLE_FIELDS = ["paper_title", "author", "email", "co_authors", "organization", "status", "notes"];

export function filterPapers(papers, query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return papers;
    return papers.filter((paper) =>
        SEARCHABLE_FIELDS.some((field) => paper[field]?.toLowerCase().includes(q))
    );
}
