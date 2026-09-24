import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getJSON } from "../utils/storage";

export default function Dashboard() {
    const [user, setUser] =
        useState(null);

    const [files, setFiles] =
        useState([]);

    const [history, setHistory] =
        useState([]);

    const [favorites, setFavorites] =
        useState([]);

    useEffect(() => {
        setUser(
            getJSON(
                "toolery_user",
                null
            )
        );

        setFiles(
            getJSON(
                "toolery_files",
                []
            )
        );

        setHistory(
            getJSON(
                "toolery_history",
                []
            )
        );

        setFavorites(
            getJSON(
                "toolery_favorites",
                [
                    "Merge PDF",
                    "OCR",
                    "Chat With PDF",
                ]
            )
        );
    }, []);

    const displayFiles =
        files.length > 0
            ? files
            : [
                  {
                      name: "Project_Report.pdf",
                      type: "application/pdf",
                      status: "Completed",
                      date: "21 Aug 2026",
                  },
                  {
                      name: "College_ID.png",
                      type: "image/png",
                      status: "Completed",
                      date: "20 Aug 2026",
                  },
                  {
                      name: "Notes.pdf",
                      type: "application/pdf",
                      status: "Processing",
                      date: "20 Aug 2026",
                  },
              ];

    return (
        <main className="dashboard-page">
            <div className="container">
                <div className="dashboard-layout">
                    {/* SIDEBAR */}

                    <aside className="dashboard-sidebar">
                        <div className="sidebar-user">
                            <div className="avatar">
                                {user?.name
                                    ?.charAt(
                                        0
                                    )
                                    ?.toUpperCase() ||
                                    "U"}
                            </div>

                            <div>
                                <strong>
                                    {user?.name ||
                                        "Toolery User"}
                                </strong>

                                <small>
                                    Personal Account
                                </small>
                            </div>
                        </div>

                        <div className="sidebar-nav">
                            <Link
                                to="/dashboard"
                                className="sidebar-link active"
                            >
                                <span>
                                    Home
                                </span>
                            </Link>

                            <a
                                href="#files"
                                className="sidebar-link"
                            >
                                <span>
                                    My Files
                                </span>
                            </a>

                            <a
                                href="#history"
                                className="sidebar-link"
                            >
                                <span>
                                    History
                                </span>
                            </a>

                            <a
                                href="#favorites"
                                className="sidebar-link"
                            >
                                <span>
                                    Favorites
                                </span>
                            </a>

                            <Link
                                to="/ai"
                                className="sidebar-link"
                            >
                                <span>
                                    AI Assistant
                                </span>
                            </Link>

                            <Link
                                to="/settings"
                                className="sidebar-link"
                            >
                                <span>
                                    Settings
                                </span>
                            </Link>
                        </div>
                    </aside>

                    {/* CONTENT */}

                    <section className="dashboard-main">
                        <div className="dashboard-header">
                            <div>
                                <span className="section-label">
                                    DASHBOARD
                                </span>

                                <h1>
                                    Welcome
                                    {user?.name
                                        ? `, ${user.name}`
                                        : ""}
                                </h1>

                                <p>
                                    Manage your files
                                    and recent
                                    activity.
                                </p>
                            </div>

                            <Link
                                to="/pdf"
                                className="button"
                            >
                                New Task
                            </Link>
                        </div>

                        {/* STATS */}

                        <div className="stats-grid">
                            <Stat
                                label="Total Files"
                                value={Math.max(
                                    24,
                                    files.length
                                )}
                            />

                            <Stat
                                label="Processed"
                                value={
                                    67 +
                                    history.length
                                }
                            />

                            <Stat
                                label="Favorites"
                                value={
                                    favorites.length
                                }
                            />

                            <Stat
                                label="Storage Used"
                                value="48%"
                            />
                        </div>

                        {/* FILES */}

                        <section
                            id="files"
                            className="dashboard-section"
                        >
                            <div className="dashboard-section-header">
                                <div>
                                    <h2>
                                        My Files
                                    </h2>

                                    <p>
                                        Recently
                                        processed
                                        files
                                    </p>
                                </div>
                            </div>

                            <div className="table-wrapper">
                                <table className="files-table">
                                    <thead>
                                        <tr>
                                            <th>
                                                File
                                            </th>

                                            <th>
                                                Type
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                            <th>
                                                Date
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {displayFiles
                                            .slice(
                                                0,
                                                10
                                            )
                                            .map(
                                                (
                                                    file,
                                                    index
                                                ) => (
                                                    <tr
                                                        key={
                                                            index
                                                        }
                                                    >
                                                        <td>
                                                            <strong>
                                                                {
                                                                    file.name
                                                                }
                                                            </strong>
                                                        </td>

                                                        <td>
                                                            {getFileType(
                                                                file.type
                                                            )}
                                                        </td>

                                                        <td>
                                                            <span
                                                                className={`status status-${file.status
                                                                    ?.toLowerCase()
                                                                    .replace(
                                                                        " ",
                                                                        "-"
                                                                    )}`}
                                                            >
                                                                {
                                                                    file.status
                                                                }
                                                            </span>
                                                        </td>

                                                        <td>
                                                            {
                                                                file.date
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* HISTORY */}

                        <section
                            id="history"
                            className="dashboard-section"
                        >
                            <h2>
                                Recent History
                            </h2>

                            <div className="history-grid">
                                {history.length >
                                0 ? (
                                    history
                                        .slice(
                                            0,
                                            6
                                        )
                                        .map(
                                            (
                                                item,
                                                index
                                            ) => (
                                                <div
                                                    className="history-card"
                                                    key={
                                                        index
                                                    }
                                                >
                                                    <strong>
                                                        {
                                                            item.action
                                                        }
                                                    </strong>

                                                    <span>
                                                        {
                                                            item.status
                                                        }
                                                    </span>
                                                </div>
                                            )
                                        )
                                ) : (
                                    <>
                                        <div className="history-card">
                                            <strong>
                                                Merge PDF
                                            </strong>

                                            <span>
                                                Completed
                                            </span>
                                        </div>

                                        <div className="history-card">
                                            <strong>
                                                OCR
                                            </strong>

                                            <span>
                                                Completed
                                            </span>
                                        </div>

                                        <div className="history-card">
                                            <strong>
                                                Background
                                                Removal
                                            </strong>

                                            <span>
                                                Completed
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>
                        </section>

                        {/* FAVORITES */}

                        <section
                            id="favorites"
                            className="dashboard-section"
                        >
                            <h2>
                                Favorites
                            </h2>

                            <div className="favorite-list">
                                {favorites.map(
                                    (
                                        favorite
                                    ) => (
                                        <span
                                            key={
                                                favorite
                                            }
                                            className="favorite-pill"
                                        >
                                            {
                                                favorite
                                            }
                                        </span>
                                    )
                                )}
                            </div>
                        </section>
                    </section>
                </div>
            </div>
        </main>
    );
}

function Stat({ label, value }) {
    return (
        <div className="stat-card">
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    );
}

function getFileType(type) {
    if (
        type ===
        "application/pdf"
    ) {
        return "PDF";
    }

    if (
        type?.startsWith("image/")
    ) {
        return "Image";
    }

    return type || "File";
}