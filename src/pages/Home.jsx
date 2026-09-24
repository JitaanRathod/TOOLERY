import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import ToolCard from "../components/ToolCard";

export default function Home() {
    const [search, setSearch] = useState("");

    const tools = [
        {
            icon: "PDF",
            title: "PDF Tools",
            description:
                "Merge, split, convert and protect your PDF files.",
            to: "/pdf",
            accent: "purple",
        },
        {
            icon: "IMG",
            title: "Image Tools",
            description:
                "Compress, resize, OCR and process your images.",
            to: "/image",
            accent: "blue",
        },
        {
            icon: "AI",
            title: "AI Assistant",
            description:
                "Ask questions and get help working with your documents.",
            to: "/ai",
            accent: "orange",
        },
    ];

    const filteredTools = useMemo(() => {
        const query =
            search.trim().toLowerCase();

        if (!query) {
            return tools;
        }

        return tools.filter(
            (tool) =>
                `${tool.title} ${tool.description}`
                    .toLowerCase()
                    .includes(query)
        );
    }, [search]);

    return (
        <main>
            {/* HERO */}

            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-badge">
                        Simple tools. One platform.
                    </div>

                    <h1>
                        One Platform,
                        <br />

                        <span>
                            Many Solutions.
                        </span>
                    </h1>

                    <p className="hero-description">
                        Work with PDFs, images and
                        documents using simple,
                        fast browser-based tools.
                    </p>

                    <div className="hero-actions">
                        <Link
                            to="/pdf"
                            className="button button-large"
                        >
                            Explore Tools
                        </Link>

                        <Link
                            to="/dashboard"
                            className="button button-outline"
                        >
                            Open Dashboard
                        </Link>
                    </div>

                    <div className="hero-search">
                        <span className="search-icon">
                            ⌕
                        </span>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            placeholder="Search tools..."
                        />
                    </div>
                </div>
            </section>

            {/* TOOL SECTION */}

            <section className="section">
                <div className="container">
                    <div className="section-heading">
                        <div>
                            <span className="section-label">
                                TOOLKIT
                            </span>

                            <h2>
                                Everything you need
                            </h2>

                            <p>
                                Choose a tool and
                                start working with
                                your files.
                            </p>
                        </div>

                        <Link
                            to="/pdf"
                            className="view-all"
                        >
                            View all →
                        </Link>
                    </div>

                    {filteredTools.length > 0 ? (
                        <div className="tools-grid">
                            {filteredTools.map(
                                (tool) => (
                                    <ToolCard
                                        key={
                                            tool.title
                                        }
                                        {...tool}
                                    />
                                )
                            )}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>
                                No tools found
                            </h3>

                            <p>
                                Try another search
                                term.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* FEATURES */}

            <section className="section section-muted">
                <div className="container">
                    <div className="section-heading centered">
                        <span className="section-label">
                            WHY TOOLERY
                        </span>

                        <h2>
                            Built for everyday
                            productivity
                        </h2>
                    </div>

                    <div className="feature-grid">
                        <Feature
                            icon="01"
                            title="Easy to use"
                            description="Simple interfaces without unnecessary complexity."
                        />

                        <Feature
                            icon="02"
                            title="Browser based"
                            description="Process supported files directly from your browser."
                        />

                        <Feature
                            icon="03"
                            title="Multiple tools"
                            description="PDF, image and AI utilities available from one place."
                        />

                        <Feature
                            icon="04"
                            title="Responsive"
                            description="Designed to work across desktop, tablet and mobile."
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}

            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <div>
                            <span className="section-label">
                                GET STARTED
                            </span>

                            <h2>
                                Ready to work
                                smarter?
                            </h2>

                            <p>
                                Choose a tool and
                                get started in a
                                few clicks.
                            </p>
                        </div>

                        <Link
                            to="/pdf"
                            className="button button-white"
                        >
                            Start Using Toolery
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

function Feature({
    icon,
    title,
    description,
}) {
    return (
        <div className="feature-card">
            <div className="feature-number">
                {icon}
            </div>

            <h3>{title}</h3>

            <p>{description}</p>
        </div>
    );
}