import React from 'react';
import Button from '../components/Button';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './BookDrive.css';

const HollyDivider = () => (
    <div className="bd-ornament" role="presentation" aria-hidden="true">
        <span className="bd-ornament-rule" />
        <svg className="bd-holly" viewBox="0 0 72 30" xmlns="http://www.w3.org/2000/svg">
            <path className="bd-holly-leaf" transform="translate(36 13) rotate(-22)"
                d="M0,0 C7,-6 15,-6 22,0 C15,6 7,6 0,0 Z" />
            <path className="bd-holly-leaf" transform="translate(36 13) scale(-1 1) rotate(-22)"
                d="M0,0 C7,-6 15,-6 22,0 C15,6 7,6 0,0 Z" />
            <circle className="bd-holly-berry" cx="36" cy="18" r="2.6" />
            <circle className="bd-holly-berry" cx="31.3" cy="21" r="2.6" />
            <circle className="bd-holly-berry" cx="40.7" cy="21" r="2.6" />
        </svg>
        <span className="bd-ornament-rule" />
    </div>
);

const BookDrive = () => {
    useDocumentTitle('Holiday Book & Pajama Drive | Elizabeth Mateer, Ph.D.');

    return (
        <div className="bookdrive-page">
            <div className="container bookdrive-container">

                {/* Hero */}
                <header className="bd-hero">
                    <span className="bd-eyebrow">Holiday 2026 · Boston</span>
                    <h1 className="bd-title">A Story of Their Own</h1>
                    <p className="bd-lead">
                        This holiday season, a small community drive brought new books and pajamas to children
                        in the Boston area, through Beyond Bedtime. Thank you to everyone who gave.
                    </p>
                </header>

                <HollyDivider />

                {/* Impact */}
                <section className="bd-section bd-impact">
                    <div className="bd-stats">
                        <div className="bd-stat">
                            <span className="bd-stat-num">50</span>
                            <span className="bd-stat-label">new books</span>
                        </div>
                        <div className="bd-stat">
                            <span className="bd-stat-num">37</span>
                            <span className="bd-stat-label">pairs of pajamas</span>
                        </div>
                        <div className="bd-stat">
                            <span className="bd-stat-num">87</span>
                            <span className="bd-stat-label">gifts for local kids</span>
                        </div>
                    </div>
                    <p>
                        Most of it came from my own building, neighbors who quietly filled a box in the lobby,
                        alongside friends and a few people I have never met. Every book and every pair of pajamas
                        is going to a child who will have a warmer night because of it.
                    </p>
                </section>

                <HollyDivider />

                {/* Why */}
                <section className="bd-section bd-why">
                    <p>
                        One of my first volunteer experiences was reading to children through the Pajama Program
                        in New York. A book of one&rsquo;s own and a fresh pair of pajamas are small things that do
                        something quietly steadying for a kid at the end of the day, and a lot of children never
                        get either one new. This was a way to bring that full circle.
                    </p>
                </section>

                <HollyDivider />

                {/* About Beyond Bedtime */}
                <section className="bd-section bd-partner">
                    <span className="bd-eyebrow bd-eyebrow-left">Our partner</span>
                    <h2 className="bd-heading">Beyond Bedtime</h2>
                    <p>
                        Beyond Bedtime is a national nonprofit that gives children facing adversity new books and
                        pajamas, so they can feel cared for and ready to rest. Everything collected went to families
                        in the Boston area through their local program partners.
                    </p>
                </section>

                {/* Closing */}
                <section className="bd-cta-section">
                    <div className="bd-cta-card">
                        <span className="bd-cta-eyebrow">Until next year</span>
                        <h2 className="bd-cta-title">Give a book, give a good night</h2>
                        <p className="bd-cta-body">
                            This was the first year, and I hope to run it again next holiday season. If you&rsquo;d
                            like to hear when it comes back, get in touch.
                        </p>
                        <div className="bd-cta-buttons">
                            <Button to="/contact" variant="outline" className="bd-btn">
                                Get in touch
                            </Button>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default BookDrive;
