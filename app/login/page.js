"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleLogin(e) {
        e.preventDefault();
        setMessage("");
        setIsSuccess(false);

        if (!username.trim() || !password) {
            setMessage("Please enter username and password.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username.trim(),
                    password,
                }),
            });

            const data = await res.json();

            if (data.success) {
                setIsSuccess(true);
                setMessage("Login successful! Loading dashboard...");
                setTimeout(() => {
                    router.push("/collection");
                }, 1000);
            } else {
                setMessage(data.message || "Invalid Username or Password.");
            }
        } catch (error) {
            console.error(error);
            setMessage("Network error. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <div className="left">
                <h1>
                    Welcome <span>Back</span>
                </h1>

                <p>
                    Login to continue your journey
                    <br />
                    and explore endless possibilities.
                </p>

                <div className="feature">
                    <div className="icon">🛡</div>
                    <div>
                        <h3>Secure & Private</h3>
                        <p>Your data is protected.</p>
                    </div>
                </div>

                <div className="feature">
                    <div className="icon">⚡</div>
                    <div>
                        <h3>Lightning Fast</h3>
                        <p>High performance and reliability.</p>
                    </div>
                </div>

                <div className="feature">
                    <div className="icon">⭐</div>
                    <div>
                        <h3>Premium Experience</h3>
                        <p>Designed for modern applications.</p>
                    </div>
                </div>
            </div>

            <div className="right">
                <form onSubmit={handleLogin} className="login-card">
                    <h2>Login</h2>
                    <p>Access your account</p>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        disabled={loading || isSuccess}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        disabled={loading || isSuccess}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" disabled={loading || isSuccess}>
                        {loading ? "Authenticating..." : "Login"}
                    </button>

                    <p style={{ color: "white", marginTop: "20px" }}>
                        New User?{" "}
                        <a
                            href="/signup"
                            style={{
                                color: "#7CFC00",
                                textDecoration: "none",
                                fontWeight: "bold",
                            }}
                        >
                            Sign Up
                        </a>
                    </p>

                    {message && (
                        <h3 style={{ color: isSuccess ? "#7CFC00" : "#ff4d4d", marginTop: "20px" }}>
                            {message}
                        </h3>
                    )}
                </form>
            </div>
        </div>
    );
}