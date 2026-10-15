export async function verifyTurnstile(token, request) {
    const body = new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY ?? "",
        response: token ?? "",
    });
    const ip = request.headers.get("CF-Connecting-IP") ?? request.headers.get("X-Forwarded-For")?.split(",")[0].trim();
    if (ip) body.append("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const outcome = await res.json();
    return outcome.success === true;
}
