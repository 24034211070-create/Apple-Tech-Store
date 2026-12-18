import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer>
            <div className="footer-inner">
                <div className="footer-grid">
                    <div>
                        <div className="logo" style={{ marginBottom: '10px' }}>
                            <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18 }}>
                                <path d="M12 2C7 6 4 10 4 14a8 8 0 0 0 16 0c0-4-3-8-8-12Z" fill="var(--ink)" />
                            </svg>
                            Apple
                        </div>
                        <p style={{ fontSize: '12.5px', color: 'var(--ink-soft)', maxWidth: 220, lineHeight: 1.6 }}>
                            Light, reimagined. Designed and demoed as a concept product page.
                        </p>
                    </div>
                    <div>
                        <h5>Shop</h5>
                        <ul>
                            <li><Link to="/shop">iPhone</Link></li>
                            <li><Link to="/shop">iPad</Link></li>
                            <li><Link to="/shop">Mac</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5>Explore</h5>
                        <ul>
                            <li><Link to="/">Features</Link></li>
                            <li><Link to="/gallery">Gallery</Link></li>
                            <li><Link to="/shop">Specs</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5>Support</h5>
                        <ul>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/contact">Warranty</Link></li>
                            <li><Link to="/contact">Manuals</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5>Company</h5>
                        <ul>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/about">Careers</Link></li>
                            <li><Link to="/about">Newsroom</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 LUMEN concept site. Demo project — not an official product.</span>
                    <span>Made with React, GSAP &amp; CSS</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
