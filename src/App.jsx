import { lazy, Suspense, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './contexts/ThemeContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx'; 
import '../styles.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ToTopButton from './components/ToTopButton.jsx';
import PageTransition from './components/PageTransition.jsx';
import { CartContext, SearchContext } from './contexts/StoreContext.jsx';
import Payment from './components/Payment.jsx';

// Route-level code splitting
const Home = lazy(() => import('./pages/Home.jsx'));
const Shop = lazy(() => import('./pages/Shop.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const StorePage = lazy(() => import('./pages/StorePage.jsx'));
const ReviewPage = lazy(() => import('./pages/ReviewPage.jsx'));
const HelpPage = lazy(() => import('./pages/HelpPage.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const BuyNowPage = lazy(() => import('./pages/BuyNowPage.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function RouteLoader() {
    return <div className="route-loader" aria-hidden="true"></div>;
}

// App Content ko separate component mein daalein

function AppContent() {
    const [searchQuery, setSearchQuery] = useState('');
    const [cart, setCart] = useState([]);
    const { theme } = useTheme();

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existing = prevCart.find((item) => item.name === product.name);
            if (existing) {
                return prevCart.map((item) =>
                    item.name === product.name ? { ...item, qty: item.qty + 1 } : item,
                );
            }
            return [...prevCart, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (name) => {
        setCart((prevCart) => prevCart.filter((item) => item.name !== name));
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, count: cartCount }}>
            <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
                <Header />
                <PageTransition>
                    <Suspense fallback={<RouteLoader />}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/product" element={<ProductPage />} />
                            <Route path="/buy-now/:productId" element={<BuyNowPage />} />
                            <Route path="/store" element={<StorePage />} />
                            <Route path="/review" element={<ReviewPage />} />
                            <Route path="/help" element={<HelpPage />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="*" element={<NotFound />} />
                            <Route path="/payment" element={<Payment />} />
                        </Routes>
                    </Suspense>
                </PageTransition>
                <Footer />
                <ToTopButton />
            </SearchContext.Provider>
        </CartContext.Provider>
    );
}

// Main App component mein ThemeProvider wrap karein

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;