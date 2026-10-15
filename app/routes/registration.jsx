import { useNavigate } from "react-router-dom";
import RegistrationForm from "../components/registration";
import { Outlet } from "react-router";
import Homeslider from "../components/homeslider.jsx";
import Topics from "../components/topics.jsx";
import ContactForm from "../components/contact.jsx";

export default function Modal() {
    const navigate = useNavigate();

    return (
        <>
            <Homeslider />
            <Topics />
            <ContactForm />
            <div className="backdrop" onClick={() => navigate(-1)}>
                <div className="modal" onClick={(e) => e.stopPropagation()}>
                    <h2>Simple Modal</h2>
                    <RegistrationForm />
                    <button onClick={() => navigate(-1)}>Close</button>
                </div>
            </div>
        </>
    );
}