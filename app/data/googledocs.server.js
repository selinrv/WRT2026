import { google } from "googleapis";

const SCOPES = [
    "https://www.googleapis.com/auth/documents",
];
const keyPath = path.join(process.cwd(), "assets/files/wrt2026-ec853efd581d.json");
console.log(keyPath);
const auth = new google.auth.GoogleAuth({
    keyFile: keyPath,
    scopes: ["https://www.googleapis.com/auth/documents"],
});