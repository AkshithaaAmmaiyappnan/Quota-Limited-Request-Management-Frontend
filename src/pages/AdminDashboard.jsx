
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [users, setUsers] = useState([]);
    const [requests, setRequests] = useState([]);
    const [report, setReport] = useState(null);
    const [quotaData, setQuotaData] = useState({ userId: "", quotaLimit: "" });
    const [year, setYear] = useState(new Date().getFullYear());
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const loadDashboard = async () => {
        try {
            const [userData, requestData, reportData] = await Promise.all([
                api("/admin/users"),
                api("/admin/requests"),
                api(`/admin/usage-report?year=${year}`)
            ]);

            setUsers(userData.users || []);
            setRequests(requestData.requests || []);
            setReport(reportData);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, [year]);

    const handleAction = async (endpoint, action) => {
        setError("");
        setSuccess("");

        try {
            const data = await api(endpoint, { method: "PUT" });
            setSuccess(data.message);
            await loadDashboard();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleAssignQuota = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const data = await api("/admin/assign-quota", {
                method: "PUT",
                body: JSON.stringify(quotaData)
            });
            setSuccess(data.message);
            setQuotaData({ userId: "", quotaLimit: "" });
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
        return date ? new Date(date).toLocaleDateString("en-IN") : "-";
    };

    return (
        <div className="admin-container">
            <header className="admin-header">
                <div>
                    <h2>Quota Management System</h2>
                    <p>Admin Panel | Welcome, {user.name || "Admin"}</p>
                </div>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <main className="admin-content">
                <h1>Admin Dashboard</h1>
                <p className="admin-subtitle">Manage users, requests and yearly quotas.</p>

                {error && <div className="admin-error">{error}</div>}
                {success && <div className="admin-success">{success}</div>}

                <section className="admin-stats">
                    <div className="admin-stat-card">
                        <h3>Total Users</h3>
                        <p>{users.length}</p>
                    </div>
                    <div className="admin-stat-card">
                        <h3>Total Requests</h3>
                        <p>{requests.length}</p>
                    </div>
                    <div className="admin-stat-card">
                        <h3>Pending Requests</h3>
                        <p>{requests.filter(r => r.status === "PENDING").length}</p>
                    </div>
                    <div className="admin-stat-card">
                        <h3>Active Deductions</h3>
                        <p>{report?.totalActiveQuotaDeductions ?? "..."}</p>
                    </div>
                </section>

                <section className="admin-panel">
                    <h2>Assign Yearly Quota</h2>
                    <form className="quota-form" onSubmit={handleAssignQuota}>
                        <label>Select User</label>
                        <select
                            value={quotaData.userId}
                            onChange={(e) => setQuotaData({ ...quotaData, userId: e.target.value })}
                            required
                        >
                            <option value="">Choose a user</option>
                            {users.map((u) => (
                                <option key={u._id} value={u._id}>
                                    {u.name} ({u.email})
                                </option>
                            ))}
                        </select>

                        <label>Quota Limit</label>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter yearly quota"
                            value={quotaData.quotaLimit}
                            onChange={(e) => setQuotaData({ ...quotaData, quotaLimit: e.target.value })}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Assigning..." : "Assign Quota"}
                        </button>
                    </form>
                </section>

                <section className="admin-panel">
                    <h2>All Requests</h2>
                    <div className="admin-table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Request</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.length > 0 ? requests.map((request) => (
                                    <tr key={request._id}>
                                        <td>{request.user?.name || "Unknown"}<br />{request.user?.email}</td>
                                        <td>{request.title}</td>
                                        <td>{request.description}</td>
                                        <td>
                                            <span className={`admin-status ${request.status?.toLowerCase()}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td>{formatDate(request.createdAt)}</td>
                                        <td>
                                            {request.status === "PENDING" && (
                                                <div className="action-buttons">
                                                    <button className="approve-btn" onClick={() => handleAction(`/admin/approve/${request._id}`, "approve")}>Approve</button>
                                                    <button className="reject-btn" onClick={() => handleAction(`/admin/reject/${request._id}`, "reject")}>Reject</button>
                                                </div>
                                            )}
                                            {request.status === "APPROVED" && request.quotaDeducted && (
                                                <button className="cancel-btn" onClick={() => handleAction(`/admin/cancel/${request._id}`, "cancel")}>Cancel</button>
                                            )}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="6" className="admin-empty">No requests found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="admin-panel">
                    <div className="report-heading">
                        <h2>Yearly Usage Report</h2>
                        <input
                            type="number"
                            min="2000"
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                        />
                    </div>

                    <p>Total Active Quota Deductions: <strong>{report?.totalActiveQuotaDeductions ?? 0}</strong></p>

                    <div className="admin-table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Email</th>
                                    <th>Year</th>
                                    <th>Quota Limit</th>
                                    <th>Used</th>
                                    <th>Remaining</th>
                                </tr>
                            </thead>
                            <tbody>
                                {report?.users?.length > 0 ? report.users.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.year}</td>
                                        <td>{item.quotaLimit}</td>
                                        <td>{item.quotaUsed}</td>
                                        <td>{item.quotaRemaining}</td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="6" className="admin-empty">No usage data found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
