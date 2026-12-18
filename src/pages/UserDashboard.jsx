
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Dashboard.css";

function UserDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [quota, setQuota] = useState(null);
    const [requests, setRequests] = useState([]);
    const [formData, setFormData] = useState({ title: "", description: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const loadDashboard = async () => {
        try {
            const [quotaData, requestData] = await Promise.all([
                api("/requests/my-quota"),
                api("/requests/my-requests")
            ]);
            setQuota(quotaData);
            setRequests(requestData.requests || []);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const data = await api("/requests", {
                method: "POST",
                body: JSON.stringify(formData)
            });
            setSuccess(data.message);
            setFormData({ title: "", description: "" });
            await loadDashboard();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await api("/auth/logout", { method: "POST" });
        } catch (err) {
            console.error("Logout failed:", err.message);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/");
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN");
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h2>Quota Management System</h2>
                    <p>Welcome, {user.name || "User"}</p>
                </div>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <main className="dashboard-content">
                <h1>User Dashboard</h1>
                <p className="dashboard-subtitle">Manage your requests and yearly quota.</p>

                {error && <div className="dashboard-error">{error}</div>}
                {success && <div className="dashboard-success">{success}</div>}

                <section className="quota-cards">
                    <div className="quota-card">
                        <h3>Yearly Quota</h3>
                        <p>{quota ? quota.quotaLimit : "..."}</p>
                    </div>
                    <div className="quota-card">
                        <h3>Quota Used</h3>
                        <p>{quota ? quota.quotaUsed : "..."}</p>
                    </div>
                    <div className="quota-card">
                        <h3>Remaining Quota</h3>
                        <p>{quota ? quota.quotaRemaining : "..."}</p>
                    </div>
                </section>

                <section className="dashboard-panel">
                    <h2>Submit New Request</h2>
                    <form onSubmit={handleSubmit} className="request-form">
                        <label>Request Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter request title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Describe why you need this request"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            required
                        />

                        <button type="submit" disabled={loading || (quota && quota.quotaRemaining <= 0)}>
                            {loading ? "Submitting..." : "Submit Request"}
                        </button>
                    </form>
                    <p className="quota-note">One quota unit is deducted when you submit a request.</p>
                </section>

                <section className="dashboard-panel">
                    <h2>My Requests</h2>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.length > 0 ? requests.map((request) => (
                                    <tr key={request._id}>
                                        <td>{request.title}</td>
                                        <td>{request.description}</td>
                                        <td>
                                            <span className={`status-badge ${request.status?.toLowerCase()}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td>{formatDate(request.createdAt)}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="empty-message">No requests submitted yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default UserDashboard;
