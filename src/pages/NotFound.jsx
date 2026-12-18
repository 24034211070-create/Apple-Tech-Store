import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="page-hero not-found">
            <div className="tag">404</div>
            <h1>This page drifted off.</h1>
            <p className="lead">The page you're looking for doesn't exist — but LUMEN still does.</p>
            <div className="cta-row">
                <Link to="/" className="btn primary">Back home</Link>
            </div>
        </section>
    );
}

export default NotFound;
