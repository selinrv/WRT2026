import { Modal, Button, Form } from 'react-bootstrap';
import { useState, useEffect, useRef } from "react";
import { useActionData, useNavigation, useRouteLoaderData } from 'react-router-dom';
import { useSubmit } from "react-router";
import { useFetcher } from 'react-router-dom';

export default function Homeslider() {

    const [isOpen, setIsOpen] = useState(false);
    const [show, setShow] = useState(false);
    const submit     = useSubmit();
    const actionData = useActionData();
    const navigation = useNavigation();

    const [error, setError]     = useState('');
    const fetcher = useFetcher();
    const subscribeFetcher = useFetcher();
    const { TURNSTILE_SITE_KEY } = useRouteLoaderData("root") ?? {};
    const turnstileRef = useRef(null);
    const turnstileWidgetId = useRef(null);
    const [turnstileToken, setTurnstileToken] = useState("");
    console.log("fetcher", fetcher)
    const success      = fetcher.data?.success;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {    // 👈 async, no page reload
        fetcher.submit(formData, {
            method: 'post',
            action: '/contact-form'
        });
    };

    useEffect(() => {
        if (success) {
            setShow(false);
            setFormData({ name: '', email: '', message: '' });
        }
    }, [success]);

    useEffect(() => {
        if (!TURNSTILE_SITE_KEY) return;

        const render = () => {
            if (!turnstileRef.current || turnstileWidgetId.current !== null) return;
            turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
                sitekey: TURNSTILE_SITE_KEY,
                callback: (token) => setTurnstileToken(token),
                "expired-callback": () => setTurnstileToken(""),
                "error-callback": () => setTurnstileToken(""),
            });
        };

        if (window.turnstile) {
            render();
        } else {
            let script = document.getElementById("cf-turnstile-script");
            if (!script) {
                script = document.createElement("script");
                script.id = "cf-turnstile-script";
                script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
                script.async = true;
                document.head.appendChild(script);
            }
            script.addEventListener("load", render);
        }

        return () => {
            if (turnstileWidgetId.current !== null) {
                window.turnstile?.remove(turnstileWidgetId.current);
                turnstileWidgetId.current = null;
            }
        };
    }, [TURNSTILE_SITE_KEY]);

    // Turnstile tokens are single-use, so issue a fresh one after every subscription attempt.
    useEffect(() => {
        if (subscribeFetcher.state === "idle" && subscribeFetcher.data && turnstileWidgetId.current !== null) {
            window.turnstile?.reset(turnstileWidgetId.current);
            setTurnstileToken("");
        }
    }, [subscribeFetcher.state, subscribeFetcher.data]);


    return (
            <section id="home" className="hero-area img-bg">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="hero-content">

                            <h1>WRT <span>2026</span></h1>
                            <p>
                                Thank you for joining us!
                            </p>
                            <p>
                                The VIII International Conference on Welding and Related Technologies
                                took place on 5-9 October 2026 in Uzhhorod, Ukraine. We are grateful to
                                all speakers, participants and partners who made WRT 2026 a success.
                            </p>
                            <p className="date">See you in 2028!</p>
                            <subscribeFetcher.Form method="post" action="/subscribe" className="hero-subscribe-form">
                                <p className="hero-subscribe-label">Subscribe to get news about WRT 2028</p>
                                <div className="hero-subscribe-row">
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        required
                                        aria-label="Email address"
                                    />
                                    <Button type="submit" variant="primary"
                                            disabled={subscribeFetcher.state !== 'idle' || !turnstileToken}>
                                        {subscribeFetcher.state !== 'idle' ? 'Subscribing...' : 'Subscribe'}
                                    </Button>
                                </div>
                                <div ref={turnstileRef} className="hero-subscribe-turnstile"></div>
                                {subscribeFetcher.data?.success && (
                                    <p className="hero-subscribe-message">Thank you! You are subscribed.</p>
                                )}
                                {subscribeFetcher.data?.error && (
                                    <p className="hero-subscribe-message error">{subscribeFetcher.data.error}</p>
                                )}
                            </subscribeFetcher.Form>
                            <Modal show={show} onHide={() => setShow(false)} centered>
                                <Modal.Header closeButton>
                                    <Modal.Title>Contact Form</Modal.Title>
                                </Modal.Header>

                                <Modal.Body>
                                    <Form>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter name"
                                                name="name"
                                                onChange={handleChange}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Email</Form.Label>
                                            <Form.Control
                                                type="email"
                                                placeholder="Enter email"
                                                name="email"
                                                onChange={handleChange}
                                            />
                                        </Form.Group>
                                        <Form.Group className="mb-1">
                                            <div className="d-flex justify-content-between">
                                                <Form.Label>Message</Form.Label>
                                                <small className="text-muted">

                                                </small>
                                            </div>
                                            <Form.Control
                                                as="textarea"          // 👈 this turns it into a <textarea>
                                                name="message"
                                                rows={4}               // height in lines
                                                maxLength={500}        // character limit
                                                placeholder="Write your message here..."
                                                value={formData.message}
                                                onChange={handleChange}

                                                style={{ resize: 'vertical' }}  // allow vertical resize only
                                            />
                                            <Form.Text className="text-muted">
                                                Be as detailed as possible.
                                            </Form.Text>
                                        </Form.Group>
                                    </Form>
                                </Modal.Body>

                                <Modal.Footer>
                                    <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
                                    <Button variant="primary" onClick={handleSubmit}>Submit</Button>
                                </Modal.Footer>
                            </Modal>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="hero-img">
                            <img src="/assets/img/new_hero.jpg" alt="WRT 2026 conference"
                                 style={{width: '100%', height: 'auto', borderRadius: 12}} />
                        </div>
                    </div>
                </div>
            </div>
            </section>
    )
}
