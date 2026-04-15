import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

const roleLabels = { student: "Student", teacher: "Teacher", admin: "Admin" };

export default function Login() {
  const navigate = useNavigate();
  const { role } = useParams();
  const loginRole = role || "";
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    // For now no verification; proceed to internal dashboard
    const redirectRole = loginRole || "student";
    navigate(`/internal/${redirectRole}`, {
      state: { email: form.email, role: redirectRole },
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login {loginRole ? `as ${roleLabels[loginRole] || loginRole}` : "(Select role below)"}</h2>

        {loginRole ? (
          <form onSubmit={handleSubmit} className="auth-form">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} required minLength={6} />
            <button type="submit" className="start-btn">Continue as {roleLabels[loginRole] || loginRole}</button>
          </form>
        ) : (
          <div className="role-grid">
            <Link className="start-btn role-btn" to="/login/student">Login as Student</Link>
            <Link className="start-btn role-btn" to="/login/teacher">Login as Teacher</Link>
            <Link className="start-btn role-btn" to="/login/admin">Login as Admin</Link>
          </div>
        )}

        <p>
          New here? <Link className="og" to="/signup">Create an account</Link>
        </p>
        <p>
          Go back to <Link className="og" to="/">Home</Link>
        </p>
      </div>
    </div>
  );
}
