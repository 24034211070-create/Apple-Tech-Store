import { useEffect, useState } from 'react';

function ToTopButton() {
    const [showToTop, setShowToTop] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowToTop(window.scrollY > 600);
        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <button
            type="button"
            className={showToTop ? 'to-top show' : 'to-top'}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 19V5M5 12l7-7 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    );
}

export default ToTopButton;
