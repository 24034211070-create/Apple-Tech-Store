import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';

const galleryItems = [
    // Phones
    { src: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80', label: 'Premium phone display', alt: 'Modern smartphone in hand', tag: 'phones' },
    { src: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80', label: 'Phone photography', alt: 'Phone camera experience', tag: 'phones' },
    { src: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80', label: 'Night mode photography', alt: 'Phone capturing night scene', tag: 'phones' },
    { src: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80', label: 'Sleek smartphone design', alt: 'Smartphone side view', tag: 'phones' },

    // Laptops
    { src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80', label: 'Laptop setup', alt: 'Laptop on a desk', tag: 'laptops' },
    { src: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80', label: 'Work and creativity', alt: 'Laptop and accessories', tag: 'laptops' },
    { src: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80', label: 'Portable laptop', alt: 'Slim laptop in use', tag: 'laptops' },
    { src: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80', label: 'Creator workspace', alt: 'Laptop with creative tools', tag: 'laptops' },

    // MacBooks
    { src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80', label: 'MacBook workspace', alt: 'MacBook on workspace', tag: 'macbooks' },
    { src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80', label: 'MacBook detail', alt: 'Close view of MacBook', tag: 'macbooks' },
    { src: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80', label: 'MacBook Pro lifestyle', alt: 'MacBook Pro on table', tag: 'macbooks' },
    { src: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80', label: 'Minimal Mac setup', alt: 'Clean MacBook desk setup', tag: 'macbooks' },

    // Store
    { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80', label: 'Tech store experience', alt: 'Store display with devices', tag: 'store' },
    { src: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80', label: 'Support and setup', alt: 'Device support desk', tag: 'store' },
    { src: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80', label: 'In-store consultation', alt: 'Customer getting help in store', tag: 'store' },
    { src: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80', label: 'Premium display zone', alt: 'Modern tech store interior', tag: 'store' },
];

const filters = ['all', 'phones', 'laptops', 'macbooks', 'store'];

function Gallery() {
    const addRevealRef = useReveal([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const visibleItems = activeFilter === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.tag === activeFilter);

    useEffect(() => {
        const onKey = (e) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowRight') {
                setLightboxIndex((i) => (i + 1) % visibleItems.length);
            }
            if (e.key === 'ArrowLeft') {
                setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightboxIndex, visibleItems.length]);

    useEffect(() => {
        if (lightboxIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [lightboxIndex]);

    return (
        <>
            {/* Hero */}
            <section className="page-hero">
                <div className="tag">Gallery</div>
                <h1>Modern tech, beautifully presented.</h1>
                <p className="lead">
                    Explore our carefully curated collection of smartphones, laptops, and MacBooks.
                    Every image is captured to show real design, real performance, and real lifestyle.
                </p>
            </section>

            {/* Filters */}
            <section id="gallery-filters">
                <div className="filter-row reveal-item" ref={addRevealRef}>
                    {filters.map((f) => (
                        <button
                            key={f}
                            type="button"
                            className={`filter-pill${activeFilter === f ? ' active' : ''}`}
                            onClick={() => {
                                setActiveFilter(f);
                                setLightboxIndex(null);
                            }}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </section>

            {/* Gallery Grid */}
            <section id="gallery">
                <div className="gallery-grid reveal-item" ref={addRevealRef}>
                    {visibleItems.map((item, idx) => (
                        <button
                            className="gallery-item" key={`${item.label}-${idx}`} type="button"
                            onClick={() => setLightboxIndex(idx)}>
                            <div className="gallery-img-wrap">
                                <img src={item.src} alt={item.alt} loading="lazy" />
                            </div>
                            <span className="gcap">{item.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Extra Content Section */}
            <section className="gallery-extra">
                <div className="container">
                    <div className="extra-content reveal-item" ref={addRevealRef}>
                        <div className="extra-text">
                            <div className="tag">Why our gallery?</div>
                            <h2>See the difference before you buy.</h2>
                            <p>
                                We don’t just sell devices — we show you how they look and feel in real life.
                                From the way light hits a MacBook screen to the camera quality of the latest smartphones,
                                every photo is chosen to help you make a confident decision.
                            </p>
                            <ul className="extra-list">
                                <li>High-resolution product photography</li>
                                <li>Real lifestyle setups (not just studio shots)</li>
                                <li>Side-by-side comparison friendly images</li>
                                <li>Updated regularly with newest models</li>
                            </ul>
                        </div>

                        <div className="extra-stats">
                            <div className="stat-box">
                                <strong>16+</strong>
                                <span>Curated shots</span>
                            </div>
                            <div className="stat-box">
                                <strong>4</strong>
                                <span>Categories</span>
                            </div>
                            <div className="stat-box">
                                <strong>100%</strong>
                                <span>Real devices</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightboxIndex !== null && visibleItems[lightboxIndex] && (
                <div className="lightbox" onClick={() => setLightboxIndex(null)}>
                    <button
                        className="lightbox-close"
                        type="button"
                        aria-label="Close"
                        onClick={() => setLightboxIndex(null)}
                    >
                        ✕
                    </button>

                    <button
                        className="lightbox-nav prev"
                        type="button"
                        aria-label="Previous"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length);
                        }}
                    >
                        ‹
                    </button>

                    <figure onClick={(e) => e.stopPropagation()}>
                        <img
                            src={visibleItems[lightboxIndex].src}
                            alt={visibleItems[lightboxIndex].alt}
                        />
                        <figcaption>{visibleItems[lightboxIndex].label}</figcaption>
                    </figure>

                    <button
                        className="lightbox-nav next"
                        type="button"
                        aria-label="Next"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex((i) => (i + 1) % visibleItems.length);
                        }}
                    >
                        ›
                    </button>
                </div>
            )}
        </>
    );
}

export default Gallery;