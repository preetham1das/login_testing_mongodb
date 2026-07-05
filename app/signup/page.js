"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSignup(e) {
        e.preventDefault();
        setMessage("");
        setIsSuccess(false);

        // Verification checks
        if (!username.trim() || !password) {
            setMessage("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/signup", {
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
                setMessage("Account Created Successfully! Redirecting to login...");
                
                // Redirect user after 2 seconds to see the success message
                setTimeout(() => {
                    router.push("/login");
                }, 2000);
            } else {
                setMessage(data.message || "Signup failed. Please try again.");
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
                    Join <span>Us</span>
                </h1>

                <p>
                    Create an account to start curating
                    <br />
                    your exclusive image collection today.
                </p>

                <div className="feature">
                    <div className="icon">✨</div>
                    <div>
                        <h3>Instant Access</h3>
                        <p>Get immediate entry to your private feed.</p>
                    </div>
                </div>

                <div className="feature">
                    <div className="icon">☁️</div>
                    <div>
                        <h3>Cloud Storage</h3>
                        <p>Sync resources and preferences instantly.</p>
                    </div>
                </div>

                <div className="feature">
                    <div className="icon">🔒</div>
                    <div>
                        <h3>High-Grade Security</h3>
                        <p>Your password is secure with industry standards.</p>
                    </div>
                </div>
            </div>

            <div className="right">
                <form className="login-card" onSubmit={handleSignup}>
                    <h2>Sign Up</h2>
                    <p>Create your new account</p>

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

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        disabled={loading || isSuccess}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    <button type="submit" disabled={loading || isSuccess}>
                        {loading ? "Creating..." : "Create Account"}
                    </button>

                    <p style={{ color: "white", marginTop: "20px" }}>
                        Already have an account?{" "}
                        <a
                            href="/login"
                            style={{
                                color: "#7CFC00",
                                textDecoration: "none",
                                fontWeight: "bold",
                            }}
                        >
                            Login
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