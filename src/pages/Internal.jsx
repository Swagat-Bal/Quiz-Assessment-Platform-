import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import "./Internal.css";

const roleTitles = {
  student: "Student Portal",
  teacher: "Teacher Dashboard",
  admin: "Admin Control Center",
};

const featureList = {
  student: ["Smart adaptive quizzes", "Review solutions", "Track learning progress"],
  teacher: ["Create assignments", "Grade quiz results", "Class performance view"],
  admin: ["Manage accounts", "System analytics", "Platform settings"],
};

export default function Internal() {
  const { role } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "student@domain.com";
  const selectedRole = role || "student";
  const roleName = selectedRole[0].toUpperCase() + selectedRole.slice(1);

  const handleNavigate = (path) => {
    navigate(path, { state: { email, role: selectedRole } });
  };

  return (
    <div className="internal-page">
      <header className="internal-header">
        <div>
          <div className="internal-subtitle">Adaptive Academic Platform</div>
          <div className="internal-title">{roleTitles[selectedRole] || "Internal Page"}</div>
        </div>
        <button className="internal-button" onClick={() => navigate("/")}>Back Home</button>
      </header>

      <main className="internal-grid">
        <section className="info-card">
          <div className="info-header">
            <div>
              <p className="label">Logged in as</p>
              <p className="value">{email}</p>
              <p className="meta-text">{roleName} account</p>
            </div>
            <span className="role-pill">{roleName}</span>
          </div>

          <p className="info-copy">
            Explore all platform features from this page. This internal page is the default dashboard where you can access profile, quizzes, analytics, and more.
          </p>

          <div className="action-row">
            <button className="pill" onClick={() => handleNavigate("/quizzes")}>Quizzes</button>
            <button className="pill" onClick={() => handleNavigate("/analytics")}>Analytics</button>
            <button className="pill" onClick={() => handleNavigate("/profile")}>Learning Plan</button>
            <button className="pill" onClick={() => handleNavigate("/settings")}>Profile</button>
          </div>

          <div className="action-row">
            <Link className="link-pill" to="/login">Switch role</Link>
            <button className="refresh-pill" onClick={() => navigate(`/internal/${selectedRole}`)}>Refresh</button>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-top">
            <div>
              <div className="profile-heading">Profile</div>
              <div>Email: {email}</div>
              <div>Role: {roleName}</div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="small-card"><div className="small-label">Completed tasks</div><div className="small-value">9</div></div>
            <div className="small-card"><div className="small-label">Course progress</div><div className="small-value">72%</div></div>
          </div>
        </section>
      </main>

      <section className="features-section">
        <div className="features-header">
          <div><div className="features-top">FEATURES</div><h2>Explore Platform Features</h2></div>
          <div className="features-actions">
            <Link className="feature-link" to="/">Home</Link>
            <Link className="feature-link white" to="/login">Logout</Link>
          </div>
        </div>

        <div className="feature-grid">
          {featureList[selectedRole].map((feature) => (
            <div key={feature} className="feature-box">
              <div className="feature-title">{feature}</div>
              <div className="feature-copy">This area shows the feature quick action for your role.</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}