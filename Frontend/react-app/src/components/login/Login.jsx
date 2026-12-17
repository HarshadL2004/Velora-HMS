import React, { useState, useContext } from "react";
import Button from "../Button";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import Brand from "../Brand.jsx";
import { apiRequest } from "../../api.js";

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setIsLoggedIn, setRole } = useContext(AuthContext);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await apiRequest("/api/accounts/login/", {
                method: "POST",
                body: JSON.stringify({ username, password }),
            });

            setIsLoggedIn(true);
            setRole(data.role);
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("role", data.role);

            if (data.role === "doctor") {
                navigate(
                    data.has_doctor_profile
                        ? "/doctor-dashboard"
                        : "/doctor/create-profile",
                    { replace: true }
                );
            } else {
                navigate("/patient-dashboard", { replace: true });
            }
        } catch (err) {
            console.error("Login error:", err);
            setError(err.message || "Unable to log in. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page pt-5 pb-5">
            <div className="login-card">
                <Brand className="auth-brand" />
                <h2 className="text-center mb-3">Welcome back</h2>
                <p className="text-center login-subtext">
                    Log in to your Velora Health account
                </p>

                {location.state && location.state.registrationSuccess && (
                    <div className="alert alert-success text-center" role="status">
                        Your account is ready. Log in to continue.
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        className="btn btn-success w-100 mt-3"
                        text={loading ? "Logging in..." : "Login"}
                    />
                </form>

                <p className="text-center mt-3 small">
                    Don’t have an account?{" "}
                    <span
                        className="login-link"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
