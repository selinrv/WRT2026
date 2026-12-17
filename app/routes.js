import { index, route } from "@react-router/dev/routes";

export default [index("routes/home.jsx"),
    route("auth/google/callback", "routes/auth/google/callback.jsx"),
    route("auth/google", "routes/auth/google.jsx"),
    route("privacy-policy", "routes/privacy.jsx"),
    route("contact-form", "routes/contact.jsx"),
    route("subscribe", "routes/subscribe.jsx"),
    route("paper-upload", "routes/paper-upload.jsx"),
    route("presentation-upload", "routes/presentation-upload.jsx"),
    route("ar", "routes/ar.jsx"),
    route("admin", "routes/admin.jsx"),
    route("admin/export", "routes/admin-export.jsx"),
    route("admin/reviews/:paperId/:number", "routes/admin-review.jsx")
];
