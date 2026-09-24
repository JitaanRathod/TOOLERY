import { useEffect, useState } from "react";
import {
    NavLink,
    Link,
    useNavigate,
} from "react-router-dom";

import { getJSON } from "../utils/storage";

export default function Navbar() {
    const navigate = useNavigate();

    const [user, setUser] = useState(
        getJSON("toolery_user", null)
    );

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const syncUser = () => {
            setUser(
                getJSON("toolery_user", null)
            );
        };

        window.addEventListener(
            "storage",
            syncUser
        );

        return () =>
            window.removeEventListener(
                "storage",
                syncUser
            );
    }, []);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const logout = () => {
        localStorage.removeItem(
            "toolery_user"
        );

        setUser(null);
        closeMenu();
        navigate("/");
    };

    const navClass = ({ isActive }) =>
        `nav-link ${
            isActive ? "active" : ""
        }`;

    return (
        <header className="site-header">
            <div className="navbar-container">
                <Link
                    to="/"
                    className="logo"
                    onClick={closeMenu}
                >
                    <span className="logo-mark">
                        T
                    </span>

                    <span>Toolery</span>
                </Link>

                <button
                    className="mobile-menu-button"
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={() =>
                        setMenuOpen(
                            !menuOpen
                        )
                    }
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav
                    className={`main-nav ${
                        menuOpen
                            ? "mobile-open"
                            : ""
                    }`}
                >
                    <NavLink
                        to="/"
                        className={navClass}
                        onClick={closeMenu}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/pdf"
                        className={navClass}
                        onClick={closeMenu}
                    >
                        PDF
                    </NavLink>

                    <NavLink
                        to="/image"
                        className={navClass}
                        onClick={closeMenu}
                    >
                        Image
                    </NavLink>

                    <NavLink
                        to="/ai"
                        className={navClass}
                        onClick={closeMenu}
                    >
                        AI
                    </NavLink>

                    <NavLink
                        to="/dashboard"
                        className={navClass}
                        onClick={closeMenu}
                    >
                        Dashboard
                    </NavLink>

                    {user ? (
                        <>
                            <NavLink
                                to="/settings"
                                className={navClass}
                                onClick={closeMenu}
                            >
                                Settings
                            </NavLink>

                            <button
                                className="nav-logout"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="nav-login"
                            onClick={closeMenu}
                        >
                            Login
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}