import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import { CartContext } from '../contexts/StoreContext.jsx';
// import Macbook from "../../dist/assets/Macbook.png";

const featuredProducts = [
    {
        id: 'nova-14-pro',
        name: 'Nova 14 Pro',
        type: 'Phone',
        price: '₹79,900',
        rating: 4.8,
        reviews: 1254,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
        images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=900&q=80',
        ],
        blurb: 'Flagship phone with a gorgeous OLED screen, premium build, and blazing performance for creators.',
        features: ['120Hz display', '50MP camera', 'All-day battery', 'Fast wireless charging'],
    },
    {
        id: 'lumenbook-air',
        name: 'LumenBook Air',
        type: 'Laptop',
        price: '₹94,999',
        rating: 4.7,
        reviews: 936,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        images: [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
        ],
        blurb: 'Ultra-light laptop with a responsive keyboard, sleek chassis, and quiet cooling for all-day productivity.',
        features: ['16GB RAM', '512GB SSD', '14-inch display', 'Thunderbolt 4'],
    },
    {
        id: 'macbook-pro-m3',
        name: 'MacBook Pro M3',
        type: 'MacBook',
        price: '₹1,69,999',
        rating: 4.9,
        reviews: 1842,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
        images: [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=900&q=80',
        ],
        blurb: 'Studio-grade MacBook with the latest M3 chip, long battery life, and elegant metal finish.',
        features: ['M3 chip', '18-hour battery', '16-inch Liquid Retina', 'Studio-quality mic'],
    },
];

const highlights = [
    'Latest phone, laptop and MacBook arrivals',
    'Flexible EMI options and exchange deals',
    'Verified warranty and fast doorstep delivery',
];

const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
        alt: 'Premium phone display',
        label: 'Phone showcase',
    },
    {
        src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        alt: 'Slim laptop on desk',
        label: 'Laptop collection',
    },
    {
        src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
        alt: 'MacBook workspace',
        label: 'MacBook range',
    },
    {
        src: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80',
        alt: 'Tech store display',
        label: 'Store experience',
    },
    {
        src: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        alt: 'Laptop and accessories',
        label: 'Work setup',
    },
    {
        src: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80',
        alt: 'Portable laptop',
        label: 'Portable power',
    },
];

function ProductPage() {
    const addRevealRef = useReveal([]);
    const { addToCart } = useContext(CartContext);

    return (
        <div className="page-shell">
            <section className="page-hero">
                <div className="tag">Products</div>
                <h1>Phones, laptops and MacBooks that feel premium.</h1>
                <p className="lead">Explore the newest devices from our curated phone store collection and find the right fit for work, travel, and play.</p>
                <div className="page-hero-effect" aria-hidden="true"></div>
            </section>

            <section>
                <div className="hero-card reveal-item" ref={addRevealRef}>
                    <div>
                        <div className="tag">Featured launch</div>
                        <h2>Choose from the best tech for modern life.</h2>
                        <p>Every device is selected for performance, durability, and style so your setup feels effortless.</p>
                        <div className="cta-row" style={{ justifyContent: 'flex-start', marginTop: 24 }}>
                            <Link to="/shop" className="btn primary">Shop today</Link>
                            <Link to="/store" className="btn ghost">Visit our store</Link>
                        </div>
                    </div>
                    <ul className="stat-list">
                        {highlights.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">Top picks</div>
                    <h2>Fresh arrivals for every kind of user.</h2>
                </div>
                <div className="product-grid reveal-item" ref={addRevealRef}>
                    {featuredProducts.map((product) => (
                        <article key={product.id} className="product-card">
                            <div className="product-card-media">
                                <img src={product.image} alt={product.name} loading="lazy" />
                                <div className="product-badge">{product.type}</div>
                                <div className="product-rating">{product.rating} ★ ({product.reviews})</div>
                            </div>
                            <div className="product-body">
                                <h3>{product.name}</h3>
                                <p>{product.blurb}</p>
                                <div className="product-gallery">
                                    {product.images.map((src, index) => (
                                        <img key={`${product.id}-${index}`} src={src} alt={`${product.name} view ${index + 1}`} loading="lazy" />
                                    ))}
                                </div>
                                <ul>
                                    {product.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                                <div className="product-footer">
                                    <span>{product.price}</span>
                                    <div className="product-actions">
                                        <button type="button" className="btn ghost" onClick={() => addToCart(product)}>
                                            Add to cart
                                        </button>
                                        <Link to={`/buy-now/${product.id}`} className="btn primary">
                                            Buy Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section>
                <div className="section-head reveal-item" ref={addRevealRef}>
                    <div className="tag">More visuals</div>
                    <h2>Explore more devices through our curated images.</h2>
                </div>
                <div className="image-strip reveal-item" ref={addRevealRef}>
                    {galleryImages.map((image) => (
                        <div key={image.label} className="image-tile">
                            <img src={image.src} alt={image.alt} loading="lazy" />
                            <span>{image.label}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default ProductPage;

