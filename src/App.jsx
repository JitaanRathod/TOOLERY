import {
    Routes,
    Route,
    useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import Home from "./pages/Home";
import PDF from "./pages/PDF";
import Image from "./pages/Image";
import AI from "./pages/AI";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Settings from "./pages/Settings";
import Contact from "./pages/Contact";

export default function App() {
    const location = useLocation();

    const showFooter = [
        "/",
        "/contact",
    ].includes(location.pathname);

    return (
        <div className="app">
            <Navbar />

            <div className="page-content">
                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/pdf"
                        element={<PDF />}
                    />

                    <Route
                        path="/image"
                        element={<Image />}
                    />

                    <Route
                        path="/ai"
                        element={<AI />}
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/signup"
                        element={<Signup />}
                    />

                    <Route
                        path="/settings"
                        element={<Settings />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />
                </Routes>
            </div>

            {showFooter && <Footer />}

            <Toast />
        </div>
    );
}