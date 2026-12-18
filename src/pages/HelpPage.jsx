import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';

const helpCards = [
    {
        title: 'Need help choosing?',
        text: 'Our team can recommend the best phone, laptop, or MacBook based on your needs, budget, and usage.',
        link: '/contact',
        linkText: 'Get recommendation',
    },
    {
        title: 'Warranty & repair',
        text: 'We support warranty claims, screen repairs, battery replacement, and full device diagnostics.',
        link: '/contact',
        linkText: 'Start a claim',
    },
    {
        title: 'Delivery & returns',
        text: 'Track your order, request returns, or exchange a device within 7 days of delivery.',
        link: '/contact',
        linkText: 'Track or return',
    },
    {
        title: 'Payment & EMI help',
        text: 'Questions about UPI, cards, net banking, or no-cost EMI options? We’re happy to guide you.',
        link: '/payment',
        linkText: 'View payment options',
    },
];

const popularTopics = [
    {
        title: 'How do I track my order?',
        text: 'Once your order is shipped, you will receive a tracking link via SMS and email. You can also contact us with your order ID.',
    },
    {
        title: 'What is the return policy?',
        text: 'You can return most products within 7 days of delivery if they are unused and in original packaging. Some conditions apply.',
    },
    {
        title: 'Do you offer trade-in?',
        text: 'Yes. Bring your old phone or laptop to the store or start an online trade-in. We give instant credit toward your new device.',
    },
    {
        title: 'How long does delivery take?',
        text: 'Most orders in major cities arrive in 2–4 business days. Remote locations may take 5–7 days.',
    },
    {
        title: 'Is there a student discount?',
        text: 'Yes. Students and educators can get exclusive pricing on selected MacBooks and accessories with valid ID.',
    },
    {
        title: 'Can I get same-day setup?',
        text: 'Yes, at our store. We transfer data, set up accounts, and optimize your new device before you leave.',
    },
];

const contactMethods = [
    {
        title: 'Call us',
        detail: '+91 98765 43210',
        sub: 'Mon–Sat, 10 AM – 8 PM',
        action: 'tel:+919876543210',
        actionText: 'Call now',
    },
    {
        title: 'Email support',
        detail: 'support@appletech.com',
        sub: 'We reply within 24 hours',
        action: 'mailto:support@appletech.com',
        actionText: 'Send email',
    },
    {
        title: 'Visit the store',
        detail: '123 Lumen Avenue, Downtown',
        sub: 'Get hands-on help in person',
        action: '/store',
        actionText: 'Store details',
    },
];

const faqs = [
    {
        q: 'How do I start a warranty claim?',
        a: 'Contact us with your order ID and a short description of the issue. We will guide you through inspection and next steps — either repair, replacement, or store credit.',
    },
    {
        q: 'Can I change or cancel my order?',
        a: 'You can cancel or modify an order within 2 hours of placing it, as long as it has not been shipped. After that, please contact support as soon as possible.',
    },
    {
        q: 'Do you provide data transfer service?',
        a: 'Yes. In-store we offer free data transfer from your old phone or laptop to the new one. Online customers can book a remote assistance session.',
    },
    {
        q: 'What payment methods do you accept?',
        a: 'We accept UPI, credit/debit cards, net banking, popular wallets, and Cash on Delivery (on eligible orders). No-cost EMI is also available on select cards.',
    },
];

function HelpPage() {
    const addRevealRef = useReveal([]);
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="page-shell">
            {/* Hero */}
            <section className="page-hero">
                <div className="tag">Help Center</div>
                <h1>We’re here whenever you need support.</h1>
                <p className="lead">
                    Whether you need help choosing a device, tracking an order, or resolving an issue — our team is ready to assist.
                </p>
            </section>

            {/* Main Help Cards */}
            <section>
                <div className="help-grid reveal-item" ref={addRevealRef}>
                    {helpCards.map((card) => (
                        <article key={card.title} className="help-card">
                            <h3>{card.title}</h3>
                            <p>{card.text}</p>
                            <Link to={card.link} className="btn ghost">
                                {card.linkText}
                            </Link>
                        </article>
                    ))}
                </div>
            </section>

            {/* Popular Topics */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Popular topics</div>
                    <h2>Quick answers to common questions.</h2>
                </div>
                <div className="feature-grid reveal-item" ref={addRevealRef}>
                    {popularTopics.map((topic) => (
                        <div key={topic.title} className="feature-card">
                            <h3>{topic.title}</h3>
                            <p>{topic.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Methods */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Get in touch</div>
                    <h2>Talk to a real person.</h2>
                    <p>Choose the way that’s most convenient for you.</p>
                </div>
                <div className="help-grid reveal-item" ref={addRevealRef}>
                    {contactMethods.map((method) => (
                        <article key={method.title} className="help-card">
                            <h3>{method.title}</h3>
                            <p style={{ fontWeight: 600, marginBottom: '4px' }}>{method.detail}</p>
                            <p style={{ opacity: 0.7, marginBottom: '16px' }}>{method.sub}</p>
                            {method.action.startsWith('/') ? (
                                <Link to={method.action} className="btn ghost">
                                    {method.actionText}
                                </Link>
                            ) : (
                                <a href={method.action} className="btn ghost">
                                    {method.actionText}
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </section>

            {/* FAQ Accordion */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">FAQs</div>
                    <h2>More answers for you.</h2>
                </div>
                <div className="faq-list reveal-item" ref={addRevealRef}>
                    {faqs.map((item, idx) => (
                        <div className={`faq-item${openFaq === idx ? ' open' : ''}`} key={item.q}>
                            <button type="button" className="faq-q" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                                {item.q}
                                <span className="faq-toggle">
                                    {openFaq === idx ? '−' : '+'}
                                </span>
                            </button>
                            <div className="faq-a">
                                <p>{item.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="cta-section">
                <div className="cta-box reveal-item" ref={addRevealRef}>
                    <h2>Still need help?</h2>
                    <p>
                        Our support team is available every day. Reach out and we’ll get back to you as quickly as possible.
                    </p>
                    <div className="cta-row" style={{ justifyContent: 'center', marginTop: '20px' }}>
                        <Link to="/contact" className="btn primary">
                            Contact Support
                        </Link>
                        <Link to="/store" className="btn ghost">
                            Visit Store
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HelpPage;