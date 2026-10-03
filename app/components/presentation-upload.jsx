import { useEffect, useRef, useState } from "react";
import { useFetcher } from "react-router-dom";
import { toast } from "sonner";
import { presentationDays } from "../data/program";

const ACCEPTED = [".ppt", ".pptx", ".pdf"];
const MAX_FILE_MB = 100;

function fileError(file) {
    if (!file) return "Please attach your presentation.";
    const ext = "." + file.name.split(".").pop().toLowerCase();
    if (!ACCEPTED.includes(ext)) return `Unsupported file type. Allowed: ${ACCEPTED.join(", ")}`;
    if (file.size > MAX_FILE_MB * 1024 * 1024) return `File is too large (max ${MAX_FILE_MB} MB).`;
    return null;
}

function humanSize(bytes) {
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// Registered speakers pick their talk from the program and upload slides.
// Posts to the /presentation-upload resource route.
export default function PresentationUpload() {
    const fetcher = useFetcher();
    const fileRef = useRef(null);
    const [day, setDay] = useState("");
    const [start, setStart] = useState("");
    const [file, setFile] = useState(null);
    const [clientErrors, setClientErrors] = useState({});

    const busy = fetcher.state !== "idle";
    const result = fetcher.data;
    const errors = { ...(result?.errors || {}), ...clientErrors };
    const talks = presentationDays.find((d) => d.dayNumber === day)?.talks ?? [];

    useEffect(() => {
        if (fetcher.state !== "idle" || !result) return;
        if (result.success) {
            toast.success("Presentation uploaded");
            setFile(null);
            if (fileRef.current) fileRef.current.value = "";
        } else if (result.errors?.form) {
            toast.error(result.errors.form);
        }
    }, [fetcher.state, result]);

    function chooseFile(f) {
        setFile(f);
        setClientErrors((prev) => ({ ...prev, presentation: f ? fileError(f) || undefined : undefined }));
    }

    function onSubmit(e) {
        const problems = {};
        if (!day || !start) problems.slot = "Please choose your presentation from the program.";
        const fe = fileError(file);
        if (fe) problems.presentation = fe;
        setClientErrors(problems);
        if (Object.keys(problems).length > 0) e.preventDefault();
    }

    return (
        <section className="pres-upload-section pt-100 pb-150 pt-md-50" id="presentation-upload">
            <div className="container">
                <div className="section-title text-center mb-60">
                    <h2>Upload Your Presentation</h2>
                    <p>For registered speakers: choose your presentation from the program and upload your slides</p>
                </div>

                <fetcher.Form
                    method="post"
                    action="/presentation-upload"
                    encType="multipart/form-data"
                    className="pres-form"
                    onSubmit={onSubmit}
                    noValidate
                >
                    <fieldset className="pres-group" disabled={busy}>
                        <legend>1. Your email</legend>
                        <p className="pres-help">Use the email you registered for the conference with.</p>
                        <label className="pres-field">
                            <span>Email</span>
                            <input type="email" name="email" autoComplete="email" required />
                            {errors.email && <em className="pres-error">{errors.email}</em>}
                        </label>
                    </fieldset>

                    <fieldset className="pres-group" disabled={busy}>
                        <legend>2. Your presentation</legend>
                        <div className="pres-row pres-row--slot">
                            <label className="pres-field">
                                <span>Day</span>
                                <select
                                    name="day"
                                    value={day}
                                    onChange={(e) => { setDay(e.target.value); setStart(""); }}
                                >
                                    <option value="">Select day</option>
                                    {presentationDays.map((d) => (
                                        <option key={d.id} value={d.dayNumber}>{d.label}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="pres-field">
                                <span>Time (EET)</span>
                                <select name="start" value={start} onChange={(e) => setStart(e.target.value)} disabled={!day}>
                                    <option value="">Select time</option>
                                    {talks.map((t) => (
                                        <option key={t.start} value={t.start}>{t.time}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <label className="pres-field">
                            <span>Presentation title</span>
                            <select value={start} onChange={(e) => setStart(e.target.value)} disabled={!day}>
                                <option value="">Select title</option>
                                {talks.map((t) => (
                                    <option key={t.start} value={t.start}>{t.title} — {t.speaker}</option>
                                ))}
                            </select>
                        </label>
                        {errors.slot && <em className="pres-error">{errors.slot}</em>}
                    </fieldset>

                    <fieldset className="pres-group" disabled={busy}>
                        <legend>3. File</legend>
                        <label className={`pres-drop${file ? " has-file" : ""}`}>
                            <input
                                ref={fileRef}
                                type="file"
                                name="presentation"
                                accept={ACCEPTED.join(",")}
                                onChange={(e) => chooseFile(e.target.files?.[0] || null)}
                            />
                            {file ? (
                                <span className="pres-drop-file">
                                    <strong>{file.name}</strong>
                                    <span>{humanSize(file.size)} · click to choose a different file</span>
                                </span>
                            ) : (
                                <span className="pres-drop-hint">
                                    <strong>Choose your presentation</strong>
                                    <span>.ppt, .pptx or .pdf, up to {MAX_FILE_MB} MB</span>
                                </span>
                            )}
                        </label>
                        {errors.presentation && <em className="pres-error">{errors.presentation}</em>}
                    </fieldset>

                    {result?.success && (
                        <div className="pres-success" role="status">
                            <strong>Thank you! Your presentation has been received.</strong>
                            <span>{result.dayLabel}, {result.talk.time} — {result.talk.title}</span>
                            <span className="pres-success-file">Saved as {result.filename}</span>
                            <span>Uploading again for the same topic replaces this file.</span>
                        </div>
                    )}

                    <div className="pres-actions">
                        <button type="submit" className="main-btn btn-hover" disabled={busy}>
                            {busy ? "Uploading…" : "Upload presentation"}
                        </button>
                    </div>
                </fetcher.Form>
            </div>
        </section>
    );
}
