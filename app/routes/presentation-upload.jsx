import { findPresentationSlot } from "../data/program";

// Resource route: the upload form on the home page posts here with a fetcher.
export async function action({ request }) {
    const { emailIsRegistered } = await import("../data/papers.server");
    const {
        presentationBaseName,
        savePresentation,
        MAX_PRESENTATION_BYTES,
        PRESENTATION_EXT,
    } = await import("../data/presentations.server");

    const formData = await request.formData();
    const email = (formData.get("email") || "").toString().trim();
    const day = (formData.get("day") || "").toString();
    const start = (formData.get("start") || "").toString();
    const file = formData.get("presentation");

    const errors = {};
    if (!email) errors.email = "Please enter the email you registered with.";

    const slot = findPresentationSlot(day, start);
    if (!slot) errors.slot = "Please choose your talk from the program.";

    if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
        errors.presentation = "Please attach your presentation.";
    } else {
        const ext = "." + file.name.split(".").pop().toLowerCase();
        if (!PRESENTATION_EXT.includes(ext)) {
            errors.presentation = `Unsupported file type. Allowed: ${PRESENTATION_EXT.join(", ")}`;
        } else if (file.size > MAX_PRESENTATION_BYTES) {
            errors.presentation = "File is too large (max 100 MB).";
        }
    }
    if (Object.keys(errors).length > 0) return { errors };

    try {
        if (!(await emailIsRegistered(email))) {
            return { errors: { email: "This email is not registered for WRT2026. Please use the email you registered with." } };
        }
    } catch (error) {
        console.log("Presentation registration check error:", error);
        return { errors: { form: "We couldn't check your registration. Please try again later." } };
    }

    try {
        const baseName = presentationBaseName(slot.day.dayNumber, slot.talk.start, slot.talk.title);
        const { filename } = await savePresentation(file, baseName, email);
        console.log("Saved presentation:", filename, "from", email);
        return { success: true, filename, talk: slot.talk, dayLabel: slot.day.label };
    } catch (error) {
        console.log("Presentation save error:", error);
        return { errors: { form: "We couldn't save your file. Please try again or contact the office." } };
    }
}
