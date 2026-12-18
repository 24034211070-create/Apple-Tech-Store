import { useContext, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CartContext, SearchContext } from '../contexts/StoreContext.jsx';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';
const NAV_ITEMS = [
    { to: '/', label: 'Home' },
    { to: '/product', label: 'Product' },
    { to: '/shop', label: 'Shop' },
    { to: '/store', label: 'Store' },
    { to: '/review', label: 'Review' },
    { to: '/help', label: 'Help' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
];

function Header() {
    const headerRef = useRef(null);
    const searchInputRef = useRef(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const location = useLocation();
    const { count } = useContext(CartContext);
    const { searchQuery, setSearchQuery } = useContext(SearchContext);

    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);


    useEffect(() => {
        const onScroll = () => {
            if (headerRef.current) {
                headerRef.current.classList.toggle('scrolled', window.scrollY > 8);
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <header id="siteHeader" ref={headerRef}>
                <NavLink to="/" className="logo">
                    <svg viewBox="0 0 1024 1024" className="apple-logo" xmlns="http://www.w3.org/2000/svg" aria-label="Apple logo">
                        <path d="M811.1 524.8c.5 113.5 93.4 151.1 94 151.3-1 3.6-14.9 52.7-49.3 104.4-29.9 44.7-61.2 89.5-110.7 90.3-47.1.8-62.6-30.8-117-30.8-54.4 0-70.5 30.1-117.9 31.8-48.3 1.8-82.3-45.1-112.1-89.8-60.8-91.1-107.1-257.9-45.7-360.8 33.2-55.1 92.1-90.1 159.1-91.9 45.3-1.2 88 26.6 117.9 26.6 30 0 76.8-32.7 128.9-28.5 21.8 1.8 83.7 8.8 122.8 63.9-3.2 2-73.4 43.4-73.2 129.3zm-64-201.3c32.7-39.8 54.8-95.9 48.7-151.5-47.1 1.9-104.4 31.4-138.1 71.2-30.3 36.4-56.9 93.9-49.8 148.7 52.5 4.1 104.5-26.7 139.2-68.4z" fill="currentColor" />
                    </svg>
                </NavLink>
                <nav className="links">
                    {NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === '/'}
                            className={({ isActive }) => (isActive ? 'active' : undefined)}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
                <div className="nav-actions">
                    <button className="icon-btn" type="button" aria-label="Search" onClick={() => searchInputRef.current?.focus()}>
                        <svg viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 1 5.29-2.29l4.7 4.7-1.42 1.42-4.7-4.7A7.96 7.96 0 0 1 11 19Zm0-14a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" fill="currentColor" /></svg>
                    </button>
                    <input
                        ref={searchInputRef}
                        className="search-input"
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="icon-btn cart-btn" type="button" aria-label="Cart">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45C7.11 16.37 7 16.68 7 17a2 2 0 1 0 2 2h10v-2H9.42a.25.25 0 0 1-.24-.15l.03-.03L10.1 15h7.45a2 2 0 0 0 1.84-1.24l3.24-7.1-.04-.02A1 1 0 0 0 21 5H6.21l-.94-2H1v2h2l3.6 7.59L5.2 16.04A3.98 3.98 0 0 0 7 17a4 4 0 1 0 4-4h7a1 1 0 0 0 .84-.45l3.1-4.7-1.72-1.1L18 9H7V4Z" fill="var(--ink)" /></svg>
                        {count > 0 && <span className="cart-count">{count}</span>}
                    </button>
                    <NavLink to="/shop" className="btn primary" style={{ padding: '8px 18px', fontSize: 13 }}>
                        Buy
                    </NavLink>
                    <button
                        className={`icon-btn theme-btn ${theme === "dark" ? "dark-btn" : "light-btn"}`}
                        type="button"
                        aria-label="Toggle theme"
                        onClick={toggleTheme}
                    >
                        {theme === "light" ? (
                            // Moon Icon
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M21 12.79A9 9 0 1111.21 3c0 .34.02.67.05 1A7 7 0 0020 12c.34 0 .67-.02 1-.05z"
                                    fill="currentColor"
                                />
                            </svg>
                        ) : (
                            // Sun Icon
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="5" fill="currentColor" />
                            </svg>
                        )}
                    </button>
                    <button
                        type="button"
                        className="burger"
                        id="burger"
                        aria-label="Toggle menu"
                        onClick={() => setMobileOpen((prev) => !prev)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </header>

            <div className={`mobile-menu${mobileOpen ? ' open' : ''}`} id="mobileMenu">
                {NAV_ITEMS.map((item) => (
                    <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMobileOpen(false)}>
                        {item.label}
                    </NavLink>
                ))}
            </div>
        </>
    );
}

export default Header;
