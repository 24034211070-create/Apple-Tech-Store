import { useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import { Link } from 'react-router-dom';

const pricing = [
    {
        title: 'APPLE',
        price: '79,900',
        details: [
            '256GB storage',
            '6.7" EverClear 120Hz OLED',
            'Dual-lens 48MP camera',
            'Up to 48-hour battery',
            'IP68 water & dust resistance',
            '1-year warranty + free engraving',
        ],
        primary: false,
    },
    {
        title: 'APPLE Pro',
        price: '1,09,900',
        details: [
            '512GB storage',
            'Prism P2 neural chip',
            'Triple-lens 108MP camera',
            'Up to 72-hour battery',
            'Titanium frame + IP68',
            'Priority support + free case',
        ],
        primary: true,
        badge: 'Most Popular',
    },
    {
        title: 'APPLE Pro Max',
        price: '1,39,900',
        details: [
            '1TB storage',
            'Prism P2 neural chip',
            '5x optical zoom + 8K video',
            'Best-in-class battery life',
            'Pro camera system',
            'Exclusive accessories bundle',
        ],
        primary: false,
    },
];

const features = [
    {
        title: 'EverClear Display',
        desc: '6.7-inch 120Hz OLED that stays buttery smooth even under bright sunlight. HDR10+ and 2000 nits peak brightness.',
    },
    {
        title: 'Prism P2 Chip',
        desc: 'Blazing-fast 3nm processor built for AI, gaming, multitasking and future-ready performance.',
    },
    {
        title: 'Pro-Grade Camera',
        desc: 'Up to 108MP triple-lens system with 5x optical zoom, Night Mode, and 8K video recording.',
    },
    {
        title: 'All-Day+ Battery',
        desc: 'Up to 72 hours of mixed usage with intelligent power management and fast 65W charging.',
    },
];

const specs = [
    { label: 'Display', value: '6.7" EverClear OLED, 120Hz, HDR10+, 2000 nits' },
    { label: 'Chip', value: 'Prism P2 (3nm), 6-core CPU + Neural Engine' },
    { label: 'Battery', value: 'Up to 72 hours mixed usage • 65W wired + 30W wireless' },
    { label: 'Storage', value: '256GB / 512GB / 1TB options' },
    { label: 'Camera', value: '108MP main + ultrawide + 5x telephoto' },
    { label: 'Build', value: 'Titanium frame, Gorilla Glass Victus, IP68' },
    { label: 'Security', value: 'Under-display fingerprint + Face Unlock' },
    { label: 'Connectivity', value: '5G dual SIM (nano + eSIM), Wi-Fi 6E, Bluetooth 5.3' },
];

const comparison = [
    { feature: 'Storage', lumen: '256GB', pro: '512GB', max: '1TB' },
    { feature: 'Chip', lumen: 'Prism P1', pro: 'Prism P2', max: 'Prism P2' },
    { feature: 'Main Camera', lumen: '48MP', pro: '108MP', max: '108MP' },
    { feature: 'Zoom', lumen: '2x', pro: '3x', max: '5x optical' },
    { feature: 'Video', lumen: '4K', pro: '4K', max: '8K' },
    { feature: 'Battery', lumen: '48 hrs', pro: '72 hrs', max: '72+ hrs' },
    { feature: 'Frame', lumen: 'Aluminum', pro: 'Titanium', max: 'Titanium' },
];

const boxContents = [
    'LUMEN smartphone',
    'USB-C to USB-C cable',
    '20W power adapter',
    'SIM ejector tool',
    'Quick start guide',
    '1-year warranty card',
];

const faqs = [
    {
        q: 'Which model should I choose?',
        a: 'LUMEN Pro is the sweet spot for most people — you get the powerful Prism P2 chip and triple-lens camera without paying for the largest storage. Choose Pro Max only if you regularly shoot 8K video or need the 5x optical zoom.',
    },
    {
        q: 'What is the warranty and return policy?',
        a: 'Every LUMEN comes with a 1-year limited warranty covering manufacturing defects. You also get free engraving at checkout and a 7-day easy return window if you change your mind.',
    },
    {
        q: 'Does it support 5G and dual SIM?',
        a: 'Yes. All LUMEN models support dual 5G SIMs (nano + eSIM) and work on all major Indian networks including Jio, Airtel, and Vi.',
    },
    {
        q: 'Is there an exchange or trade-in offer?',
        a: 'Yes. You can exchange your old phone and get instant value deducted at checkout. The final amount depends on the condition and model of your current device.',
    },
    {
        q: 'When will I receive my order?',
        a: 'Most orders are delivered within 2–4 business days across major cities. You’ll receive real-time tracking once your order is shipped.',
    },
    {
        q: 'Do you offer EMI options?',
        a: 'Yes. No-cost EMI is available on major credit cards and select debit cards for 3, 6, 9, and 12 months. You can also use Bajaj Finserv and other financing partners.',
    },
];

function Shop() {
    const addRevealRef = useReveal([]);
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <>
            {/* Hero */}
            <section className="page-hero">
                <div className="tag">Shop</div>
                <h1>Choose your Device.</h1>
                <p className="lead">
                    Premium design, pro-level performance, and all-day battery — every APPLE ships with a 1-year warranty, free engraving, and fast delivery.
                </p>
            </section>

            {/* Pricing Cards */}
            <section id="pricing">
                <div className="price-grid reveal-item" ref={addRevealRef}>
                    {pricing.map((plan) => (
                        <div
                            key={plan.title}
                            className={`price-card ${plan.primary ? 'featured' : ''}`}
                        >
                            {plan.badge && <div className="badge">{plan.badge}</div>}
                            <h3>{plan.title}</h3>
                            <div className="price">
                                <sup>₹</sup>
                                {plan.price}
                            </div>
                            <ul>
                                {plan.details.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <Link
                                to="/payment"
                                className={`btn ${plan.primary ? 'primary' : 'ghost'}`}
                            >
                                Buy {plan.title}
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Key Features */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Why LUMEN</div>
                    <h2>Built to feel premium every day.</h2>
                    <p>Designed for people who want power, camera quality, and battery life without compromise.</p>
                </div>
                <div className="features-grid reveal-item" ref={addRevealRef}>
                    {features.map((item) => (
                        <div className="feature-card" key={item.title}>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison Table */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Compare</div>
                    <h2>Find the right LUMEN for you.</h2>
                </div>
                <div className="compare-table-wrap reveal-item" ref={addRevealRef}>
                    <table className="compare-table">
                        <thead>
                            <tr>
                                <th>Feature</th>
                                <th>LUMEN</th>
                                <th>LUMEN Pro</th>
                                <th>LUMEN Pro Max</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparison.map((row) => (
                                <tr key={row.feature}>
                                    <td>{row.feature}</td>
                                    <td>{row.lumen}</td>
                                    <td>{row.pro}</td>
                                    <td>{row.max}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Specs */}
            <section id="specs">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Specifications</div>
                    <h2>The details, if you’re curious.</h2>
                </div>
                <div className="specs-grid reveal-item" ref={addRevealRef}>
                    {specs.map((spec) => (
                        <div className="spec" key={spec.label}>
                            <h4>{spec.label}</h4>
                            <p>{spec.value}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* What's in the box */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Unboxing</div>
                    <h2>What’s in the box</h2>
                </div>
                <div className="box-grid reveal-item" ref={addRevealRef}>
                    {boxContents.map((item) => (
                        <div className="box-item" key={item}>
                            <span className="box-check">✓</span>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section id="faq">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Questions</div>
                    <h2>Before you buy.</h2>
                </div>
                <div className="faq-list reveal-item" ref={addRevealRef}>
                    {faqs.map((item, idx) => (
                        <div
                            className={`faq-item${openFaq === idx ? ' open' : ''}`}
                            key={item.q}
                        >
                            <button
                                type="button"
                                className="faq-q"
                                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                            >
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

            {/* Final CTA */}
            <section className="cta-section">
                <div className="cta-box reveal-item" ref={addRevealRef}>
                    <h2>Ready to upgrade?</h2>
                    <p>
                        Choose your LUMEN today and experience the perfect balance of performance, camera, and battery life.
                    </p>
                    <div className="cta-row" style={{ justifyContent: 'center', marginTop: '20px' }}>
                        <a href="#pricing" className="btn primary">
                            View Plans
                        </a>
                        <Link to="/gallery" className="btn ghost">
                            See Gallery
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Shop;