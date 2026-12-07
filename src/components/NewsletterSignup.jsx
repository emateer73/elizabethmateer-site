import React, { useState, useRef } from 'react';
import './NewsletterSignup.css';

// Posts directly to Elizabeth's MailerLite "Website signups" form
// (account 2558507, form 206163472914843187). Double opt-in is on, so a
// new subscriber gets a confirmation email before they're added.
const MAILERLITE_ACTION =
    'https://assets.mailerlite.com/jsonp/2558507/forms/206163472914843187/subscribe';

const NewsletterSignup = ({
    heading = 'Stay in touch',
    blurb = 'Occasional notes on attention, identity, and the writing life. A few times a year, plus a longer reflection each December.',
    className = '',
}) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const formRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Honeypot: a real person never fills this. If it's filled, drop silently.
        const hp = formRef.current?.querySelector('input[name="hp_website"]');
        if (hp && hp.value) return;

        const addr = email.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) {
            setStatus('error');
            return;
        }

        setStatus('submitting');
        try {
            const body = new URLSearchParams();
            body.append('fields[email]', addr);
            body.append('ml-submit', '1');
            body.append('anticsrf', 'true');
            // no-cors: the request reaches MailerLite; the opaque response isn't readable,
            // which is fine — double opt-in confirms the address by email.
            await fetch(MAILERLITE_ACTION, { method: 'POST', mode: 'no-cors', body });
            setStatus('success');
        } catch (err) {
            setStatus('error');
        }
    };

    return (
        <section className={`newsletter-signup ${className}`.trim()}>
            <div className="container newsletter-inner">
                <h2 className="newsletter-heading">{heading}</h2>
                <p className="newsletter-blurb">{blurb}</p>

                {status === 'success' ? (
                    <p className="newsletter-success" role="status">
                        Almost there, check your inbox to confirm your subscription.
                    </p>
                ) : (
                    <>
                        <form
                            ref={formRef}
                            className="newsletter-form"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            <label htmlFor="newsletter-email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="newsletter-email"
                                type="email"
                                name="fields[email]"
                                className="newsletter-input"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (status === 'error') setStatus('idle');
                                }}
                                required
                                aria-invalid={status === 'error'}
                            />
                            {/* Honeypot, hidden from humans */}
                            <input
                                type="text"
                                name="hp_website"
                                className="newsletter-hp"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                            />
                            <button
                                type="submit"
                                className="newsletter-btn"
                                disabled={status === 'submitting'}
                            >
                                {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                            </button>
                        </form>
                        {status === 'error' && (
                            <p className="newsletter-error" role="alert">
                                Please enter a valid email address.
                            </p>
                        )}
                        <p className="newsletter-finenote">No spam. Unsubscribe anytime.</p>
                    </>
                )}
            </div>
        </section>
    );
};

export default NewsletterSignup;
