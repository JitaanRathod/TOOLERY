import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link
                            to="/"
                            className="footer-logo"
                        >
                            Toolery
                        </Link>

                        <p>
                            PDF, image and AI
                            tools designed to
                            make everyday file
                            work simpler.
                        </p>

                        <span className="footer-small">
                            A student project for
                            simple online file
                            tools.
                        </span>
                    </div>

                    <div>
                        <h3>
                            Quick Links
                        </h3>

                        <Link to="/">
                            Home
                        </Link>

                        <Link to="/pdf">
                            PDF Tools
                        </Link>

                        <Link to="/image">
                            Image Tools
                        </Link>

                        <Link to="/ai">
                            AI Assistant
                        </Link>
                    </div>

                    <div>
                        <h3>
                            Account
                        </h3>

                        <Link to="/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/settings">
                            Settings
                        </Link>

                        <Link to="/contact">
                            Contact
                        </Link>
                    </div>

                    <div>
                        <h3>
                            Contact
                        </h3>

                        <p>
                            support@toolery.com
                        </p>

                        <p>
                            Ahmedabad, Gujarat,
                            India
                        </p>

                        <Link to="/contact">
                            Send us a message →
                        </Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>
                        © 2026 Toolery. All
                        rights reserved.
                    </span>

                    <span>
                        Built with React
                    </span>
                </div>
            </div>
        </footer>
    );
}