import { useEffect, useRef, useState } from "react";
import { program, programPdf } from "../data/program";

// Day-by-day conference program. Each day is a tab; arrow keys move between
// tabs (WAI-ARIA tabs pattern).
export default function Program() {
    const [activeId, setActiveId] = useState(program[0].id);
    const tabRefs = useRef([]);

    // During the conference, open on today's tab. Done after mount so the
    // server render (first day) and the first client render match.
    useEffect(() => {
        const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Kyiv" });
        const day = program.find((d) => d.isoDate === today);
        if (day) setActiveId(day.id);
    }, []);

    const activeIndex = program.findIndex((d) => d.id === activeId);
    const activeDay = program[activeIndex];

    function onTabKeyDown(e) {
        const last = program.length - 1;
        let next;
        if (e.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
        else if (e.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = last;
        else return;
        e.preventDefault();
        setActiveId(program[next].id);
        tabRefs.current[next]?.focus();
    }

    return (
        <section className="program-section pt-150 pb-100 pt-md-50" id="program">
            <div className="container">
                <div className="section-title text-center mb-60">
                    <h2>Conference Program</h2>
                    <p>5–9 October 2026 · All times are Eastern European Time (EET)</p>
                </div>

                <p className="program-note">
                    Unfortunately, due to time constraints, not every submitted paper could be included in the
                    oral programme. Priority was given to papers that require approbation of research results.
                    All conference abstracts will be published online, and we will share the links with you
                    very soon.
                </p>

                <div className="program-tabs" role="tablist" aria-label="Conference days">
                    {program.map((day, i) => {
                        const selected = day.id === activeId;
                        return (
                            <button
                                key={day.id}
                                ref={(el) => (tabRefs.current[i] = el)}
                                type="button"
                                role="tab"
                                id={`program-tab-${day.id}`}
                                aria-selected={selected}
                                aria-controls={`program-panel-${day.id}`}
                                tabIndex={selected ? 0 : -1}
                                className={selected ? "program-tab active" : "program-tab"}
                                onClick={() => setActiveId(day.id)}
                                onKeyDown={onTabKeyDown}
                            >
                                <span className="program-tab-day">Day {i + 1}</span>
                                <span className="program-tab-date">{day.date}</span>
                                <span className="program-tab-weekday">{day.weekday}</span>
                            </button>
                        );
                    })}
                </div>

                <div
                    className="program-panel"
                    role="tabpanel"
                    id={`program-panel-${activeDay.id}`}
                    aria-labelledby={`program-tab-${activeDay.id}`}
                    tabIndex={0}
                >
                    {activeDay.zoom && <ZoomBar url={activeDay.zoom} />}
                    {activeDay.sessions.map((session, si) => (
                        <div className="program-session" key={si}>
                            {session.chairman && (
                                <div className="program-chair">
                                    Chairman: <strong>{session.chairman}</strong>
                                </div>
                            )}
                            <ol className="program-list">
                                {session.items.map((item) => (
                                    <ProgramItem key={item.time} item={item} />
                                ))}
                            </ol>
                        </div>
                    ))}
                </div>

                <div className="program-download">
                    <a className="main-btn" href={programPdf} target="_blank" rel="noopener noreferrer">
                        Download full program (PDF)
                    </a>
                </div>
            </div>
        </section>
    );
}

// "https://…/j/83643198001?pwd=…" → "836 4319 8001", Zoom's usual grouping.
function zoomMeetingId(url) {
    const id = url.match(/\/j\/(\d+)/)?.[1];
    return id ? id.replace(/^(\d{3})(\d{4})(\d+)$/, "$1 $2 $3") : null;
}

function ZoomBar({ url }) {
    const meetingId = zoomMeetingId(url);
    return (
        <div className="program-zoom">
            <div className="program-zoom-text">
                <strong>Online participation</strong>
                {meetingId && <span>Zoom meeting ID: {meetingId}</span>}
            </div>
            <a className="main-btn btn-hover program-zoom-btn" href={url} target="_blank" rel="noopener noreferrer">
                Join on Zoom
            </a>
        </div>
    );
}

function ProgramItem({ item }) {
    if (item.kind === "break") {
        return (
            <li className="program-item is-break">
                <span className="program-time">{item.time}</span>
                <span className="program-break-label">{item.label}</span>
            </li>
        );
    }

    if (item.kind === "event") {
        return (
            <li className="program-item is-event">
                <span className="program-time">{item.time}</span>
                <div className="program-body">
                    <h4 className="program-title">{item.label}</h4>
                    {item.details && (
                        <ul className="program-details">
                            {item.details.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                    )}
                </div>
            </li>
        );
    }

    return (
        <li className={item.keynote ? "program-item is-talk is-keynote" : "program-item is-talk"}>
            <span className="program-time">{item.time}</span>
            <div className="program-body">
                <div className="program-meta">
                    {item.keynote && <span className="program-badge keynote">Keynote</span>}
                    <span className={`program-badge ${item.mode === "online" ? "online" : "in-person"}`}>
                        {item.mode === "online" ? "Online" : "In person"}
                    </span>
                </div>
                <h4 className="program-title">{item.title}</h4>
                <p className="program-speaker">
                    {item.speaker}<span className="program-country">· {item.country}</span>
                </p>
            </div>
        </li>
    );
}
