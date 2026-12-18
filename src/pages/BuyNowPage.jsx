import { useContext, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from '../contexts/StoreContext.jsx';

const productMap = {
    'nova-14-pro': {
        name: 'Nova 14 Pro',
        price: '₹79,900',
        description: 'A flagship phone with a gorgeous OLED screen and blazing performance for creators.',
        amazonUrl: 'https://www.amazon.in/s?k=nova+14+pro',
    },
    'lumenbook-air': {
        name: 'LumenBook Air',
        price: '₹94,999',
        description: 'Ultra-light laptop with a premium keyboard and quiet cooling system.',
        amazonUrl: 'https://www.amazon.in/s?k=lumenbook+air',
    },
    'macbook-pro-m3': {
        name: 'MacBook Pro M3',
        price: '₹1,69,999',
        description: 'Studio-grade performance for editing, coding, and serious multitasking.',
        amazonUrl: 'https://www.amazon.in/s?k=macbook+pro+m3',
    },
};

function BuyNowPage() {
    const { productId } = useParams();
    const { cart } = useContext(CartContext);
    const product = useMemo(() => productMap[productId], [productId]);

    if (!product) {
        return (
            <section className="page-hero not-found">
                <div className="tag">Buy Now</div>
                <h1>Product not found</h1>
                <p className="lead">Please return to the shop and select a valid device to buy.</p>
            </section>
        );
    }

    return (
        <section className="page-hero">
            <div className="tag">Buy Now</div>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>
            <div className="buy-now-panel">
                <div>
                    <p><strong>Price:</strong> {product.price}</p>
                    <p><strong>From:</strong> Amazon.in</p>
                </div>
                <a href={product.amazonUrl} target="_blank" rel="noreferrer" className="btn primary">Buy on Amazon</a>
            </div>
            <div className="buy-now-note">
                <p>Clicking the button will open Amazon's search results for the selected product, similar to a direct purchase flow.</p>
            </div>
        </section>
    );
}

export default BuyNowPage;
