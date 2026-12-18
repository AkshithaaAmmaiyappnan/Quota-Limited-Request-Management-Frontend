
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Auth.css";

function Register() {
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await api("/auth/register", {
                method: "POST",
                body: JSON.stringify(formData)
            });
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Create Account</h1>
                <p>Register for the Quota Management System</p>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
                    <label>Email Address</label>
                    <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
                    <label>Password</label>
                    <input type="password" name="password" placeholder="At least 6 characters" value={formData.password} onChange={handleChange} minLength={6} required />
                    <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
                </form>
                <p className="auth-footer">Already have an account? <Link to="/">Login</Link></p>
            </div>
        </div>
    );
}

export default Register;
