import { useReveal } from '../hooks/useReveal.js';

const timeline = [
    { year: '2021', title: 'The idea', text: 'Three engineers, tired of phones that got thicker every year, sketch LUMEN on a napkin: thin, quiet, fast.' },
    { year: '2023', title: 'The shell', text: 'Two years machining titanium prototypes to get a seamless, screw-free shell that survives a 2m drop.' },
    { year: '2025', title: 'The chip', text: 'Prism, a 3nm neural engine, ships in silicon after 40 revisions — half the power draw of anything before it.' },
    { year: '2026', title: 'LUMEN launches', text: 'The first LUMEN reaches customers. Light, reimagined.' },
];

const values = [
    { title: 'Quiet power', text: 'Specs should disappear into the experience, not dominate the marketing.' },
    { title: 'Built to last', text: 'A 1-year warranty is the floor, not the ceiling — we design for a decade of use.' },
    { title: 'Honest numbers', text: 'Every claim on this site is a real spec, tested the same way twice.' },
];

function About() {
    const addRevealRef = useReveal([]);

    return (
        <>
            <section className="page-hero">
                <div className="tag">About</div>
                <h1>Why we built Apple.</h1>
                <p className="lead">A small team obsessed with making a phone that gets out of your way.</p>
            </section>

            <section id="timeline">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Our story</div>
                    <h2>Four years, one idea.</h2>
                </div>
                <div className="timeline reveal-item" ref={addRevealRef}>
                    {timeline.map((step) => (
                        <div className="timeline-step" key={step.year}>
                            <div className="timeline-year">{step.year}</div>
                            <div className="timeline-line"></div>
                            <div className="timeline-body">
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="values">
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">What we believe</div>
                    <h2>Design decisions, not slogans.</h2>
                </div>
                <div className="feature-grid values-grid reveal-item" ref={addRevealRef}>
                    {values.map((value) => (
                        <div className="feature-card" key={value.title}>
                            <div className="ico"></div>
                            <div>
                                <h3>{value.title}</h3>
                                <p>{value.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="about-media">
                <div className="split reveal-item" ref={addRevealRef}>
                    <div className="copy">
                        <div className="tag">The workshop</div>
                        <h2>Where every shell is finished by hand.</h2>
                        <p>Each titanium shell passes through 14 hand-finishing steps before it ever reaches a screen or a camera module. It's slower than injection molding — on purpose.</p>
                    </div>
                    <div className="media">
                        <img src="https://picsum.photos/seed/lumenworkshop/900/700" alt="LUMEN workshop" loading="lazy" />
                        <div className="ring"></div>
                        <div className="ring2"></div>
                        <span className="caption">Finished by hand, every time</span>
                    </div>
                </div>
            </section>
        </>
    );
}

export default About;
