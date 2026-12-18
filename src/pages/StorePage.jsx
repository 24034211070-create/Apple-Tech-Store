import { useReveal } from '../hooks/useReveal.js';
import { Link } from 'react-router-dom';

const storeHighlights = [
    {
        title: 'Premium showroom',
        text: 'Experience each device in person with expert guidance and hands-on demos in a beautifully designed space.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    },
    {
        title: 'Trade-in & upgrade',
        text: 'Swap your old phone or laptop for the newest model and get instant credit toward your next purchase.',
        image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    },
    {
        title: 'Fast support',
        text: 'From setup to repairs, our certified technicians keep your devices running at peak performance.',
        image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
    },
];

const storeDetails = [
    {
        title: 'In-store expert help',
        text: 'Talk with product specialists who can recommend the perfect device, plan, and accessories based on how you work, create, and stay connected.',
        icon: '🎧',
    },
    {
        title: 'Try before you buy',
        text: 'Spend real time with every device. Compare cameras, display quality, speed, and feel in a polished showroom built for confident decisions.',
        icon: '📱',
    },
    {
        title: 'Support and service',
        text: 'Get same-day setup, software transfers, repairs, and trade-in assessments from a team that knows every device inside and out.',
        icon: '🛠️',
    },
    {
        title: 'Flexible shopping',
        text: 'Choose home delivery, curbside pickup, or in-store checkout. We also offer easy EMIs, student discounts, and upgrade credits.',
        icon: '💳',
    },
];

const storeBasics = [
    { label: 'Hours', value: 'Mon–Sat 10:00 AM – 8:00 PM\nSunday 11:00 AM – 6:00 PM' },
    { label: 'Location', value: '123 Lumen Avenue, Downtown\nNear Central Metro Station' },
    { label: 'Contact', value: '+91 98765 43210\nstore@appletech.com' },
    { label: 'Parking', value: 'Complimentary valet\nStreet parking available' },
];

const services = [
    {
        title: 'Device Setup',
        text: 'We transfer your data, set up your accounts, and optimize settings so your new device is ready the moment you leave.',
    },
    {
        title: 'Trade-in Program',
        text: 'Get an instant valuation for your old phone or laptop and use the credit toward your next purchase.',
    },
    {
        title: 'Repairs & Care',
        text: 'Screen replacements, battery service, and software issues handled by trained technicians with genuine parts.',
    },
    {
        title: 'Business & Education',
        text: 'Special pricing and bulk orders for startups, offices, schools, and colleges with dedicated support.',
    },
];

const testimonials = [
    {
        name: 'Aarav Mehta',
        role: 'Content Creator',
        text: 'The staff helped me compare three phones side by side. I left with exactly what I needed and zero confusion.',
    },
    {
        name: 'Priya Sharma',
        role: 'Student',
        text: 'Got an amazing student discount on a MacBook. The setup service saved me hours. Highly recommended.',
    },
    {
        name: 'Rohan Kapoor',
        role: 'Freelance Designer',
        text: 'Clean showroom, no pressure selling, and genuine advice. This is how tech stores should feel.',
    },
];

function StorePage() {
    const addRevealRef = useReveal([]);

    return (
        <div className="page-shell">
            {/* Hero */}
            <section className="page-hero">
                <div className="tag">Store</div>
                <h1>Visit the future of tech at our store.</h1>
                <p className="lead">
                    Our phone and laptop store offers polished devices, helpful specialists, and a premium buying experience designed around you.
                </p>
            </section>

            {/* Highlights */}
            <section>
                <div className="store-grid reveal-item" ref={addRevealRef}>
                    {storeHighlights.map((item) => (
                        <article key={item.title} className="store-card">
                            <img src={item.image} alt={item.title} loading="lazy" />
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Why Visit */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Why visit</div>
                    <h2>More than just a purchase.</h2>
                    <p>
                        Our store is designed to help you explore products, get honest advice, and leave feeling confident about your choice.
                    </p>
                </div>

                <div className="feature-grid reveal-item" ref={addRevealRef}>
                    {storeDetails.map((detail) => (
                        <div key={detail.title} className="feature-card">
                            <div className="tag-pill">{detail.icon}</div>
                            <div>
                                <h3>{detail.title}</h3>
                                <p>{detail.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Services</div>
                    <h2>Everything under one roof.</h2>
                    <p>
                        From the moment you walk in to long after you take your device home, we’re here to support you.
                    </p>
                </div>

                <div className="feature-grid reveal-item" ref={addRevealRef}>
                    {services.map((service) => (
                        <div key={service.title} className="feature-card">
                            <div>
                                <h3>{service.title}</h3>
                                <p>{service.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Visit Details */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Visit details</div>
                    <h2>Plan your visit.</h2>
                    <p>Know exactly when we’re open and how to reach us before you arrive.</p>
                </div>

                <div className="store-grid reveal-item" ref={addRevealRef}>
                    {storeBasics.map((item) => (
                        <article key={item.label} className="store-card">
                            <div style={{ padding: '24px' }}>
                                <span className="tag-pill">{item.label}</span>
                                <p style={{ whiteSpace: 'pre-line', marginTop: '12px' }}>{item.value}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Customer stories</div>
                    <h2>What people say about our store.</h2>
                </div>

                <div className="feature-grid reveal-item" ref={addRevealRef}>
                    {testimonials.map((item) => (
                        <div key={item.name} className="feature-card">
                            <div>
                                <p style={{ fontStyle: 'italic', marginBottom: '16px' }}>“{item.text}”</p>
                                <h3 style={{ marginBottom: '4px' }}>{item.name}</h3>
                                <span style={{ opacity: 0.7, fontSize: '14px' }}>{item.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="store-cta">
                <div className="container">
                    <div className="cta-strip-inner reveal-item" ref={addRevealRef}>
                        <div>
                            <div className="tag">Ready to visit?</div>
                            <h2>Come experience the difference in person.</h2>
                            <p>
                                Walk in anytime during store hours or book a personal demo session with our specialists.
                            </p>
                        </div>
                        <div className="cta-row">
                            <Link to="/shop" className="btn primary">Browse products</Link>
                            <a href="tel:+919876543210" className="btn ghost">Call the store</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default StorePage;