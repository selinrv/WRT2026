const templates = [
    {
        id: "template-1",
        name: "Presentation template 1",
        type: "Oral presentation",
        format: "PowerPoint · 16:9 widescreen",
        file: "/template_1.pptx",
        preview: "/assets/img/templates/template_1.jpg",
    },
    {
        id: "template-2",
        name: "Presentation template 2",
        type: "Oral presentation",
        format: "PowerPoint · 16:9 widescreen",
        file: "/template_2.pptx",
        preview: "/assets/img/templates/template_2.jpg",
    },
    {
        id: "poster-a1",
        name: "Poster template",
        type: "Poster presentation",
        format: "PowerPoint · A1 portrait (594 × 841 mm)",
        file: "/A1.pptx",
        preview: "/assets/img/templates/A1.jpg",
    },
];

const ptSansUrl = "https://fonts.google.com/specimen/PT+Sans";

export default function PresentationTemplates() {
    return (
        <section className="templates-section pt-100 pb-150 pt-md-50" id="templates">
            <div className="container">
                <div className="section-title text-center mb-60">
                    <h2>Presentation Templates</h2>
                    <p>Please prepare your talk or poster using one of the official WRT 2026 templates</p>
                </div>

                <div className="templates-grid">
                    {templates.map((t) => (
                        <article key={t.id} className="template-card">
                            <a className="template-preview" href={t.file} download aria-label={`Download ${t.name}`}>
                                <img src={t.preview} alt={`${t.name} preview`} loading="lazy" />
                            </a>
                            <div className="template-body">
                                <span className="template-type">{t.type}</span>
                                <h4 className="template-name">{t.name}</h4>
                                <p className="template-format">{t.format}</p>
                                <a className="main-btn btn-hover template-btn" href={t.file} download>
                                    Download .pptx
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="templates-font-note">
                    The templates use the <strong>PT Sans</strong> font. If it isn't installed on your computer,
                    download the <strong>Regular</strong> and <strong>Bold</strong> styles from{" "}
                    <a href={ptSansUrl} target="_blank" rel="noopener noreferrer">Google Fonts</a>{" "}
                    so the slides display as intended.
                </p>
            </div>
        </section>
    );
}
