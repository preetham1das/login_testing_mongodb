"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Collection() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetch("https://picsum.photos/v2/list?page=1&limit=12")
            .then((res) => res.json())
            .then((data) => {
                setImages(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load images:", err);
                setLoading(false);
            });
    }, []);

    function handleLogout() {
        // Clear any auth tokens or state if present
        router.push("/login");
    }

    return (
        <div className="gallery-container">
            {/* Navigation Header */}
            <header className="navbar">
                <div className="navbar-logo">
                    📸 <span>Visual</span>Gallery
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    🚪 Logout
                </button>
            </header>

            <main className="gallery-content">
                <div className="gallery-header">
                    <h1>Curated Showcase</h1>
                    <p>Designed for premium collections and seamless browsing.</p>
                </div>

                {loading ? (
                    /* Skeleton Loading State */
                    <div className="grid">
                        {[...Array(6)].map((_, index) => (
                            <div className="skeleton-card" key={index}>
                                <div className="skeleton-image pulse"></div>
                                <div className="skeleton-details">
                                    <div className="skeleton-text pulse"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Main Image Grid */
                    <div className="grid">
                        {images.map((img) => (
                            <div className="image-card" key={img.id}>
                                <div className="image-wrapper">
                                    <img
                                        src={img.download_url}
                                        alt={img.author}
                                        loading="lazy"
                                    />
                                    <span className="image-tag">Picsum ID: {img.id}</span>
                                </div>
                                <h3>{img.author}</h3>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}