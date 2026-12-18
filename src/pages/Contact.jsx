import { useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';

const contactCards = [
    {
        title: 'Customer Care',
        text: 'Order tracking, returns, and product setup assistance.',
        value: 'hello@lumen.example',
        hours: 'Mon–Fri · 9am–6pm IST',
    },
    {
        title: 'Technical Support',
        text: 'Firmware issues, diagnostics, and hardware troubleshooting.',
        value: 'tech@lumen.example',
        hours: '24/7 priority queue',
    },
    {
        title: 'Press & Media',
        text: 'Press kits, product samples, and interview requests.',
        value: 'press@lumen.example',
        hours: 'Response within 48h',
    },
    {
        title: 'Partnerships',
        text: 'Retail, distribution, and co-branded collaborations.',
        value: 'partners@lumen.example',
        hours: 'Business hours only',
    },
];

const officeInfo = [
    {
        city: 'Bengaluru',
        role: 'Headquarters',
        address: '12th Floor, Indiranagar Tech Park,\n100 Feet Road, Bengaluru 560038',
        note: 'Visits by appointment only',
    },
    {
        city: 'Mumbai',
        role: 'Experience Studio',
        address: 'Unit 4, Bandra Kurla Complex,\nMumbai 400051',
        note: 'Open Tue–Sat · 11am–7pm',
    },
];

const faqs = [
    {
        q: 'How long does a typical repair take?',
        a: 'Most hardware repairs are completed within 5–7 business days after we receive the device. You will receive tracking updates at every stage.',
    },
    {
        q: 'Do you offer international shipping support?',
        a: 'Yes. We currently support warranty claims and paid repairs in 18 countries. Shipping labels and return instructions are provided once your claim is approved.',
    },
    {
        q: 'Can I schedule a demo or visit?',
        a: 'Absolutely. Reach out via the Partnerships or Customer Care email and our team will arrange a time at the Bengaluru HQ or Mumbai Experience Studio.',
    },
];

function Contact() {
    const addRevealRef = useReveal([]);
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: 'General inquiry',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (field) => (e) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const resetForm = () => {
        setSubmitted(false);
        setForm({
            name: '',
            email: '',
            subject: 'General inquiry',
            message: '',
        });
    };

    return (
        <>
            {/* Hero */}
            <section className="page-hero">
                <div className="tag">Contact</div>
                <h1>We’d love to hear from you.</h1>
                <p className="lead">
                    Whether you need help with an order, want to talk about a partnership,
                    or just have a question about how LUMEN is made — our team reads every message.
                </p>
            </section>

            {/* Contact cards */}
            <section id="contact-cards">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Reach the right team</div>
                    <h2>Direct lines for every need.</h2>
                </div>

                <div className="contact-cards reveal-item" ref={addRevealRef}>
                    {contactCards.map((card) => (
                        <div className="contact-card" key={card.title}>
                            <h3>{card.title}</h3>
                            <p>{card.text}</p>
                            <span className="contact-value">{card.value}</span>
                            <span className="contact-hours">{card.hours}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Offices */}
            <section id="offices">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Locations</div>
                    <h2>Where to find us.</h2>
                </div>

                <div className="office-grid reveal-item" ref={addRevealRef}>
                    {officeInfo.map((office) => (
                        <div className="office-card" key={office.city}>
                            <div className="office-role">{office.role}</div>
                            <h3>{office.city}</h3>
                            <p className="office-address">{office.address}</p>
                            <p className="office-note">{office.note}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Form */}
            <section id="contact-form">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Send a message</div>
                    <h2>We’ll get back to you within one business day.</h2>
                </div>

                <div className="form-shell reveal-item" ref={addRevealRef}>
                    {submitted ? (
                        <div className="form-success">
                            <div className="form-success-icon">✓</div>
                            <h3>Message received.</h3>
                            <p>
                                This is a demo form, so nothing was actually sent — but this is
                                exactly how the confirmation would look after a real submission.
                            </p>
                            <button type="button" className="btn ghost" onClick={resetForm}>
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <label htmlFor="name">Full name</label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={handleChange('name')}
                                    placeholder="Alex Rivera"
                                />
                            </div>

                            <div className="form-row">
                                <label htmlFor="email">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange('email')}
                                    placeholder="alex@example.com"
                                />
                            </div>

                            <div className="form-row">
                                <label htmlFor="subject">Subject</label>
                                <select
                                    id="subject"
                                    value={form.subject}
                                    onChange={handleChange('subject')}
                                >
                                    <option value="General inquiry">General inquiry</option>
                                    <option value="Order & shipping">Order & shipping</option>
                                    <option value="Warranty / Repair">Warranty / Repair</option>
                                    <option value="Technical support">Technical support</option>
                                    <option value="Press & media">Press & media</option>
                                    <option value="Partnerships">Partnerships</option>
                                    <option value="Careers">Careers</option>
                                </select>
                            </div>

                            <div className="form-row">
                                <label htmlFor="message">How can we help?</label>
                                <textarea
                                    id="message"
                                    required
                                    rows={6}
                                    value={form.message}
                                    onChange={handleChange('message')}
                                    placeholder="Tell us a bit more about your question or request…"
                                />
                            </div>

                            <button type="submit" className="btn primary" style={{ width: '100%' }}>
                                Send message
                            </button>

                            <p className="form-note">
                                By submitting you agree to our privacy policy. We never share your
                                details with third parties.
                            </p>
                        </form>
                    )}
                </div>
            </section>

            {/* FAQ */}
            <section id="contact-faq">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Quick answers</div>
                    <h2>Common questions before you write.</h2>
                </div>

                <div className="faq-list reveal-item" ref={addRevealRef}>
                    {faqs.map((item) => (
                        <div className="faq-item" key={item.q}>
                            <h3>{item.q}</h3>
                            <p>{item.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Closing note */}
            <section className="contact-closing reveal-item" ref={addRevealRef}>
                <p>
                    Prefer email? Just write to{' '}
                    <a href="mailto:hello@lumen.example">hello@lumen.example</a> — a real human
                    will reply.
                </p>
            </section>
        </>
    );
}

export default Contact;