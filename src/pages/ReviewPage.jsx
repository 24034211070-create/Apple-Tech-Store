import { useReveal } from '../hooks/useReveal.js';

const reviews = [
    {
        name: 'Riya S.',
        role: 'Mobile creator',
        quote: 'The camera quality is stunning, and the design feels luxurious every day.',
        rating: '★★★★★',
    },
    {
        name: 'Aman K.',
        role: 'Freelancer',
        quote: 'My MacBook and phone setup feels seamless. The support team is incredibly helpful.',
        rating: '★★★★★',
    },
    {
        name: 'Nisha P.',
        role: 'Student',
        quote: 'I bought a laptop and phone bundle here and the experience was smooth from start to finish.',
        rating: '★★★★★',
    },
    {
        name: 'Sara T.',
        role: 'Graphic designer',
        quote: 'The display and color accuracy are perfect for my design work. Delivery was fast too.',
        rating: '★★★★★',
    },
    {
        name: 'Vikram S.',
        role: 'Entrepreneur',
        quote: 'Excellent value and quality. I keep coming back for gifts and upgrades.',
        rating: '★★★★★',
    },
    {
        name: 'Meera D.',
        role: 'Content creator',
        quote: 'I love how easy it is to switch between devices. Great customer service.',
        rating: '★★★★★',
    },
    {
        name: 'Arjun P.',
        role: 'Tech enthusiast',
        quote: 'Fast checkout and the product arrived exactly as described. Highly recommend.',
        rating: '★★★★★',
    },
    {
        name: 'Kavya R.',
        role: 'Marketing lead',
        quote: 'The team helped me choose the right laptop for work and it has been fantastic.',
        rating: '★★★★★',
    },
    {
        name: 'Sahil M.',
        role: 'Developer',
        quote: 'Great selection, clear product details, and quick support when I had questions.',
        rating: '★★★★★',
    },
    {
        name: 'Priya N.',
        role: 'Startup founder',
        quote: 'A smooth and confident purchase experience. I appreciate the clear returns policy.',
        rating: '★★★★★',
    },
];

function ReviewPage() {
    const addRevealRef = useReveal([]);

    return (
        <div className="page-shell">
            <section className="page-hero">
                <div className="tag">Reviews</div>
                <h1>Customers love our tech store experience.</h1>
                <p className="lead">Real feedback from people who picked their favorite phone, laptop, or MacBook from our trusted store.</p>
            </section>

            <section>
                <div className="review-grid reveal-item" ref={addRevealRef}>
                    {reviews.map((review) => (
                        <article key={review.name} className="review-card">
                            <p className="rating">{review.rating}</p>
                            <p className="quote">“{review.quote}”</p>
                            <div>
                                <h3>{review.name}</h3>
                                <span>{review.role}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default ReviewPage;
