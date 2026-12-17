import React, { useState } from "react";
import Button from "../Button";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import Brand from "../Brand.jsx";


const Register = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const [role , setRole] = useState("patient"); // default role

    const handleRegisteration = async (e) => {
        e.preventDefault();
        setErrors({});

        if (!username || !email || !password) {
            setErrors({ general: "All fields are required" });
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/accounts/register/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username, email, password, role }),
                }
            );

            let data;
            try {
                data = await response.json();
            } catch {
                throw new Error("Server returned invalid response");
            }

            if (!response.ok) {
                setErrors(data);
                return;
            }

            navigate("/login", { state: { registrationSuccess: true } });

        } catch (error) {
            setErrors({ general: error.message || "Registration failed. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page pt-5 pb-5">
            <div className="register-card">
                <Brand className="auth-brand" />
                <h2 className="text-center mb-3">Create your account</h2>
                <p className="text-center register-subtext">
                    Join Velora Health to manage your care
                </p>

                {errors.general && (
                    <div className="alert alert-danger text-center">
                        {errors.general}
                    </div>
                )}

                <form onSubmit={handleRegisteration}>
                    <div className="mb-3">
                        <label className="form-label">User Name</label>
                        <input
                            type="text"
                            className="form-control"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        {errors.username && (
                            <div className="text-danger">{errors.username}</div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        {errors.email && (
                            <div className="text-danger">{errors.email}</div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {errors.password && (
                            <div className="text-danger">{errors.password}</div>
                        )}
                    </div>

                    {/* here i want suppose someone want to register as a doctor then he will select the role of doctor and submit it */}
                    <div className="mb-3">
                        <label className="form-label">Register As</label>
                        <select
                            className="form-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="patient">Patient</option>
                            <option value="doctor">Doctor</option>
                        </select>
                    </div>
                    <Button
                        type="submit"
                        className="btn btn-primary w-100 mt-3"
                        text={loading ? "Please wait..." : "Register"}
                    />
                </form>

                <p className="text-center mt-3 small">
                    Already have an account?
                    <span
                        className="register-link"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
