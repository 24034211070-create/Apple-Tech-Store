import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useReveal } from '../hooks/useReveal.js';
// import Macstudio from "../../dist/assets/Macstudio.png";
// import Mac4 from "../../dist/assets/Mac4.png";
// import Mac3 from "../../dist/assets/Mac3.png";
// import Mac2 from "../../dist/assets/Mac2.png";
// import Phone2 from "../../dist/assets/Phone2.png";
// import Macbook from "../../dist/assets/Macbook.png";
// import Search from "../components/Search.jsx";

import Macstudio from "../assets/products/Macstudio.png";
import Mac4 from "../assets/products/Mac4.png";
import Mac3 from "../assets/products/Mac3.png";
import Mac2 from "../assets/products/Mac2.png";
import Phone2 from "../assets/products/Phone2.png";
import Macbook from "../assets/products/Macbook.png";

const colorPhones = [
    {
        id: 'blue',
        label: 'Blue',
        color: '#0071e3',
        overlay: 'rgba(0, 113, 227, 0.55)',
    },
    {
        id: 'coral',
        label: 'Coral',
        color: '#ff6b6b',
        overlay: 'rgba(255, 107, 107, 0.55)',
    },
    {
        id: 'green',
        label: 'Green',
        color: '#34c759',
        overlay: 'rgba(52, 199, 89, 0.55)',
    },
    {
        id: 'silver',
        label: 'Silver',
        color: '#0b0313c2',
        overlay: 'rgb(19, 15, 22)',
    },
];

const productImages = [Macstudio, Mac4, Mac3, Mac2];

const marqueeTexts = [
    'Phone store essentials',
    'Laptop power',
    'MacBook style',
    'Premium deals',
    'Fast delivery',
    'Expert support',
];

const features = [
    {
        title: 'Smartphones',
        description: 'Hand-picked flagships with razor-sharp displays, pro-grade cameras, and all-day battery that never lets you down.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
        ),
    },
    {
        title: 'Power Laptops',
        description: 'Machines built for creators and professionals — fast processors, silent cooling, and battery life that outlasts your longest day.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
        ),
    },
    {
        title: 'MacBook Collection',
        description: 'Thin, light, and incredibly powerful. Experience the seamless world of macOS with stunning Retina displays and all-day performance.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="12" rx="2" />
                <path d="M6 20h12" />
                <path d="M12 16v4" />
            </svg>
        ),
    },
    {
        title: 'Expert Support',
        description: 'Real humans who know tech inside out. Free advice, easy upgrades, and genuine service you can actually trust.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M13 8H7" />
                <path d="M17 12H7" />
            </svg>
        ),
    },
];

const stats = [
    { value: '24/7', label: 'Support' },
    { value: '2hr', label: 'Delivery ready' },
    { value: '100%', label: 'Trusted stock' },
];

function Home() {
    const heroRef = useRef(null);
    const sliderRefs = useRef([]);
    const currentIndex = useRef(0);
    const isAnimating = useRef(false);
    const isHoveringImage = useRef(false);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const lastX = useRef(0);
    const addRevealRef = useReveal([]);

    // ========== Color State ==========
    const [activeColor, setActiveColor] = useState(0);
    const phoneWrapRef = useRef(null);
    const isColorAnimating = useRef(false);

    // ========== Smooth Color Change ==========
    const changeColor = (index) => {
        if (isColorAnimating.current || index === activeColor) return;

        isColorAnimating.current = true;
        const wrap = phoneWrapRef.current;

        gsap.to(wrap, {
            opacity: 0,
            scale: 0.93,
            duration: 0.32,
            ease: 'power2.inOut',
            onComplete: () => {
                setActiveColor(index);

                gsap.fromTo(
                    wrap,
                    { opacity: 0, scale: 0.93 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.42,
                        ease: 'power2.out',
                        onComplete: () => {
                            isColorAnimating.current = false;
                        },
                    }
                );
            },
        });
    };

    // ========== Slider Logic ==========
    const goToSlide = (nextIndex, direction = 1) => {
        if (isAnimating.current || nextIndex === currentIndex.current) return;
        isAnimating.current = true;

        const currentImg = sliderRefs.current[currentIndex.current];
        const nextImg = sliderRefs.current[nextIndex];

        gsap.to(currentImg, {
            rotation: direction * 20,
            y: 20,
            opacity: 0,
            scale: 1.2,
            duration: 0.93,
            ease: 'power2.inOut',
        });

        gsap.fromTo(
            nextImg,
            { rotation: direction * -20, opacity: 0, scale: 0.70 },
            {
                rotation: 0,
                y: 20,
                opacity: 1,
                scale: 1.2,
                duration: 0.94,
                ease: 'power2.inOut',
                onComplete: () => {
                    currentIndex.current = nextIndex;
                    isAnimating.current = false;
                },
            }
        );
    };

    const nextSlide = () => {
        const nextIndex = (currentIndex.current + 1) % productImages.length;
        goToSlide(nextIndex, 1);
    };

    const prevSlide = () => {
        const nextIndex = (currentIndex.current - 1 + productImages.length) % productImages.length;
        goToSlide(nextIndex, -1);
    };

    useEffect(() => {
        gsap.fromTo(
            heroRef.current,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }
        );

        const autoSlide = setInterval(nextSlide, 5000);

        const handleWheel = (e) => {
            if (!isHoveringImage.current) return;
            e.preventDefault();
            if (isAnimating.current) return;

            const direction = e.deltaY > 0 ? 1 : -1;
            let nextIndex = currentIndex.current + direction;
            if (nextIndex >= productImages.length) nextIndex = 0;
            if (nextIndex < 0) nextIndex = productImages.length - 1;
            goToSlide(nextIndex, direction);
        };

        window.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            clearInterval(autoSlide);
            window.removeEventListener('wheel', handleWheel);
        };
    }, []);

    const handlePointerDown = (e) => {
        isDragging.current = true;
        startX.current = e.clientX || e.touches?.[0]?.clientX;
        lastX.current = startX.current;
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current || isAnimating.current) return;
        const clientX = e.clientX || e.touches?.[0]?.clientX;
        const deltaX = clientX - lastX.current;

        if (Math.abs(deltaX) > 45) {
            if (deltaX > 0) prevSlide();
            else nextSlide();
            lastX.current = clientX;
        }
    };

    const handlePointerUp = () => {
        isDragging.current = false;
    };

    useEffect(() => {
        window.addEventListener('mousemove', handlePointerMove);
        window.addEventListener('mouseup', handlePointerUp);
        window.addEventListener('touchmove', handlePointerMove, { passive: true });
        window.addEventListener('touchend', handlePointerUp);

        return () => {
            window.removeEventListener('mousemove', handlePointerMove);
            window.removeEventListener('mouseup', handlePointerUp);
            window.removeEventListener('touchmove', handlePointerMove);
            window.removeEventListener('touchend', handlePointerUp);
        };
    }, []);

    return (
        <>
            {/* HERO */}
            <section className="hero" ref={heroRef}>
                <div className="hero-bg" />
                <div className="hero-content">
                    <div className="eyebrow">Apple Tech Store</div>
                    <h1>
                        Phone, Makes<br />Future.
                    </h1>
                    <p className="lead">
                        Find stylish phones, powerful laptops, and premium MacBooks all in one modern store built for everyday tech lovers.
                    </p>
                    <div className="cta-row">
                        <Link to="/shop" className="btn primary">Shop now</Link>
                        <a href="#showcase" className="btn ghost">Explore devices ▸</a>
                    </div>
                    <Search />
                </div>

                <div
                    className="slider-wrapper"
                    style={{ position: 'relative', width: '100%', maxWidth: '520px', height: '520px', margin: '0 auto', overflow: 'hidden', borderRadius: '42px', cursor: 'grab', touchAction: 'none', }}
                    onMouseEnter={() => (isHoveringImage.current = true)}
                    onMouseLeave={() => {
                        isHoveringImage.current = false;
                        isDragging.current = false;
                    }}
                    onMouseDown={handlePointerDown}
                    onTouchStart={handlePointerDown}
                >
                    {productImages.map((src, index) => (
                        <img key={index} ref={(el) => (sliderRefs.current[index] = el)} src={src} alt={`Product ${index + 1}`}
                            draggable={false}
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'contain', borderRadius: '42px', boxShadow: '0 50px 100px rgba(0, 0, 0, 0.4)', opacity: index === 0 ? 1 : 0, transform: 'rotate(0deg) scale(1)', willChange: 'transform, opacity', pointerEvents: 'none', userSelect: 'none', }}
                        />
                    ))}
                </div>

                <div className="scroll-cue">
                    <span>Drag or Hover + Scroll to rotate</span>
                    <div className="stick" />
                </div>
            </section>

            {/* FEATURES */}
            <section id="features">
                <div className="container">
                    <div className="section-head reveal-item" ref={addRevealRef}>
                        <div className="tag">Why choose us</div>
                        <h2>Everything for your tech life.</h2>
                        <p>
                            From premium phones to sleek laptops and MacBooks, we bring the best devices together in one place.
                        </p>
                    </div>

                    <div className="feature-grid reveal-item" ref={addRevealRef}>
                        {features.map((feature) => (
                            <div key={feature.title} className="feature-card">
                                <div className={`ico ico-${feature.icon}`} />
                                <div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SHOWCASE PHONES */}
            <section id="showcase">
                <div className="container">
                    <div className="split reveal-item" ref={addRevealRef}>
                        <div className="copy">
                            <div className="tag">Phones</div>
                            <h2>Premium smartphones for everyday brilliance.</h2>
                            <p>
                                Our curated phone collection combines modern design, powerful cameras, and smooth performance for work, content, and communication.
                            </p>
                            <div className="stat-row">
                                {stats.map((stat) => (
                                    <div key={stat.label}>
                                        <b>{stat.value}</b>
                                        <span>{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="media">
                            <img src={Macbook}
                                alt="Modern smartphone collection"
                                loading="lazy"
                            />
                            <div className="ring" />
                            <div className="ring2" />
                            <div className="orb" />
                            <span className="caption">Premium phones, elegant design</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SHOWCASE LAPTOPS */}
            <section id="showcase2">
                <div className="container">
                    <div className="split reverse reveal-item" ref={addRevealRef}>
                        <div className="copy">
                            <div className="tag">Laptops</div>
                            <h2>Fast laptops for work and creativity.</h2>
                            <p>
                                From lightweight notebooks to high-performance machines, our laptops are made to keep up with your day.
                            </p>
                            <div className="stat-row">
                                <div><b>108MP</b><span>Main sensor</span></div>
                                <div><b>8K</b><span>Video capture</span></div>
                                <div><b>5x</b><span>Optical zoom</span></div>
                            </div>
                        </div>
                        <div className="media">
                            <img
                                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"
                                alt="Stylish laptop on desk"
                                loading="lazy"
                            />
                            <div className="ring" />
                            <div className="ring2" />
                            <div className="orb" style={{ animationDuration: '14s' }} />
                            <span className="caption">Portable power for every task</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== COLORS SECTION ========== */}
            <section id="colors">
                <div className="container">
                    <div className="section-head reveal-item" ref={addRevealRef}>
                        <div className="tag">Collection</div>
                        <h2>Choose your perfect color.</h2>
                        <p>
                            Pick from four stunning finishes. Click any color to see the phone transform.
                        </p>
                    </div>

                    <div className="colorway reveal-item" ref={addRevealRef}>
                        {/* Phone with color overlay */}
                        <div
                            ref={phoneWrapRef}
                            style={{
                                position: 'relative', display: 'flex', justifyContent: 'center', width: '100%',
                                maxWidth: '380px', margin: '0 auto',
                            }}
                        >
                            {/* Base Phone Image */}
                            <img src={Phone2} alt={colorPhones[activeColor].label} style={{
                                width: '100%', height: 'auto', objectFit: 'contain', display: 'block', position: 'relative', zIndex: 1,
                            }}
                            />

                            {/* Color Overlay Layer */}
                            <div
                                style={{
                                    position: 'absolute', inset: 0, background: colorPhones[activeColor].overlay, mixBlendMode: 'color', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit',
                                }}
                            />
                        </div>

                        {/* Color Dots */}
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '18px',
                                marginTop: '36px',
                            }}
                        >
                            {colorPhones.map((phone, index) => (
                                <button key={phone.id} type="button" onClick={() => changeColor(index)} aria-label={phone.label}
                                    style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: '50%',
                                        background: phone.color,
                                        border: activeColor === index
                                            ? '3px solid #fff'
                                            : '2px solid rgba(255,255,255,0.25)',
                                        boxShadow: activeColor === index
                                            ? `0 0 0 2px ${phone.color}, 0 4px 14px rgba(0,0,0,0.4)`
                                            : '0 2px 8px rgba(0,0,0,0.3)',
                                        cursor: 'pointer',
                                        transition: 'all 0.25s ease',
                                        outline: 'none',
                                        transform: activeColor === index ? 'scale(1.15)' : 'scale(1)',
                                    }}
                                />
                            ))}
                        </div>

                        {/* Active Color Name */}
                        <p
                            style={{
                                textAlign: 'center',
                                marginTop: 18,
                                fontSize: 15,
                                opacity: 0.75,
                                letterSpacing: '0.5px',
                            }}
                        >
                            {colorPhones[activeColor].label}
                        </p>
                    </div>
                </div>
            </section>

            {/* MARQUEE */}
            <div className="marquee-wrap">
                <div className="marquee">
                    {[...marqueeTexts, ...marqueeTexts].map((text, idx) => (
                        <span key={`${text}-${idx}`}>{text}</span>
                    ))}
                </div>
            </div>

            {/* CTA STRIP */}
            <section id="cta-strip">
                <div className="container">
                    <div className="cta-strip-inner reveal-item" ref={addRevealRef}>
                        <div>
                            <div className="tag">Visit our store</div>
                            <h2>See the latest devices in one place.</h2>
                            <p>
                                Browse the full gallery, compare models, and pick your favorite phone or laptop today.
                            </p>
                        </div>
                        <div className="cta-row">
                            <Link to="/gallery" className="btn ghost">View gallery</Link>
                            <Link to="/shop" className="btn primary">Shop Apple</Link>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}

export default Home;