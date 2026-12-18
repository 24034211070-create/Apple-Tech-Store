import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal.js';
// import server from "";

const paymentMethods = [
    {
        id: 'card',
        title: 'Credit / Debit Card',
        description: 'Visa, Mastercard, RuPay, Amex',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
        ),
    },
    {
        id: 'upi',
        title: 'UPI',
        description: 'GPay, PhonePe, Paytm, BHIM',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
    {
        id: 'netbanking',
        title: 'Net Banking',
        description: 'All major bank    s supported',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
            </svg>
        ),
    },
    {
        id: 'cod',
        title: 'Cash on Delivery',
        description: 'Pay when you receive the product',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ),
    },
];

function Payment() {
    const addRevealRef = useReveal([]);
    const [selectedMethod, setSelectedMethod] = useState('card');
    const [formData, setFormData] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        name: '',
        upiId: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Payment method selected: ${selectedMethod.toUpperCase()}\n\n(This is demo only. Real payment gateway integrate karna hoga)`);
    };

    return (
        <>
            <section className="page-hero">
                <div className="tag">Checkout</div>
                <h1>Complete your payment</h1>
                <p className="lead">
                    Secure & fast checkout. Choose your preferred payment method below.
                </p>
            </section>

            <section className="payment-section">
                <div className="container payment-layout">

                    {/* Left Side - Payment Methods */}
                    <div className="payment-methods reveal-item" ref={addRevealRef}>
                        <h2>Select Payment Method</h2>

                        <div className="methods-list">
                            {paymentMethods.map((method) => (
                                <button
                                    key={method.id}
                                    type="button"
                                    className={`method-card ${selectedMethod === method.id ? 'active' : ''}`}
                                    onClick={() => setSelectedMethod(method.id)}
                                >
                                    <div className="method-icon">{method.icon}</div>
                                    <div className="method-info">
                                        <h3>{method.title}</h3>
                                        <p>{method.description}</p>
                                    </div>
                                    <div className="method-check">
                                        {selectedMethod === method.id && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Payment Form */}
                    <div className="payment-form-card reveal-item" ref={addRevealRef}>
                        <h2>Payment Details</h2>

                        <form onSubmit={handleSubmit}>
                            {/* CARD FORM */}
                            {selectedMethod === 'card' && (
                                <>
                                    <div className="form-group">
                                        <label>Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            placeholder="ACCT-000035"
                                            maxLength="19"
                                            value={formData.cardNumber}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Expiry Date</label>
                                            <input
                                                type="text"
                                                name="expiry"
                                                placeholder="MM/YY"
                                                maxLength="5"
                                                value={formData.expiry}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>CVV</label>
                                            <input
                                                type="password"
                                                name="cvv"
                                                placeholder="•••"
                                                maxLength="4"
                                                value={formData.cvv}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Cardholder Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Name on card"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </>
                            )}

                            {/* UPI FORM */}
                            {selectedMethod === 'upi' && (
                                <div className="form-group">
                                    <label>UPI ID</label>
                                    <input
                                        type="text"
                                        name="upiId"
                                        placeholder="yourname@upi"
                                        value={formData.upiId}
                                        onChange={handleChange}
                                        required
                                    />
                                    <p className="form-hint">Example: rahul@okaxis, 9876543210@ybl</p>
                                </div>
                            )}

                            {/* NET BANKING */}
                            {selectedMethod === 'netbanking' && (
                                <div className="form-group">
                                    <label>Select Bank</label>
                                    <select required>
                                        <option value="">Choose your bank</option>
                                        <option>State Bank of India</option>
                                        <option>HDFC Bank</option>
                                        <option>ICICI Bank</option>
                                        <option>Axis Bank</option>
                                        <option>Kotak Mahindra Bank</option>
                                        <option>Punjab National Bank</option>
                                        <option>Other Banks</option>
                                    </select>
                                </div>
                            )}

                            {/* COD */}
                            {selectedMethod === 'cod' && (
                                <div className="cod-info">
                                    <p>
                                        You will pay in cash when the product is delivered to your address.
                                        Please keep the exact amount ready.
                                    </p>
                                </div>
                            )}

                            <button type="submit" className="btn primary full-width">
                                {selectedMethod === 'cod' ? 'Place Order' : 'Pay Now'}
                            </button>

                            <p className="secure-note">
                                🔒 Your payment is secure & encrypted
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="payment-trust">
                <div className="container">
                    <div className="trust-grid reveal-item" ref={addRevealRef}>
                        <div className="trust-item">
                            <strong>100% Secure</strong>
                            <span>SSL Encrypted payments</span>
                        </div>
                        <div className="trust-item">
                            <strong>Easy Returns</strong>
                            <span>7-day return policy</span>
                        </div>
                        <div className="trust-item">
                            <strong>Fast Delivery</strong>
                            <span>Same day / Next day options</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Payment;