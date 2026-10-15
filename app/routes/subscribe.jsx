import { verifyTurnstile } from "../data/turnstile.server";

// Brevo list "Site leads"
const BREVO_LIST_ID = 15;

export async function action({ request }) {
    const formData = await request.formData();

    try {
        if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), request))) {
            return { success: false, error: "Security check failed. Please try again." };
        }
    } catch (error) {
        console.log("Turnstile verification error", error);
        return { success: false, error: "Security check could not be verified. Please try again." };
    }

    const email = String(formData.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { success: false, error: "Please enter a valid email address." };
    }

    try {
        // Add the contact to the list, or add an existing contact to it
        const res = await fetch("https://api.brevo.com/v3/contacts", {
            method: "POST",
            headers: {
                "api-key": process.env.SEND_IN_BLUE ?? "",
                "content-type": "application/json",
                accept: "application/json",
            },
            body: JSON.stringify({
                email,
                listIds: [BREVO_LIST_ID],
                updateEnabled: true,
            }),
        });

        if (!res.ok) {
            console.log("Brevo subscribe error:", res.status, await res.text());
            return { success: false, error: "Subscription failed. Please try again later." };
        }
        return { success: true };
    } catch (error) {
        console.log("Error subscribing to Brevo:", error);
        return { success: false, error: "Subscription failed. Please try again later." };
    }
}

export default function Subscribe() {
    return null; // no UI needed, just handles the action
}
