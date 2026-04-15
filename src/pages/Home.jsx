import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import quizImg from "../assets/quiz.png";
import analyticsImg from "../assets/analytics.png";
import learningImg from "../assets/learning.png";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="logo" className="logo-img" />
          <span>Adaptive Academic Quiz & Assessment Platform</span>
        </div>
        <div className="nav-links">
          <Link className="nav-btn" to="/login">Login</Link>
          <Link className="nav-btn signup" to="/signup">Signup</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Adaptive Academic Quiz & Assessment Platform</h1>
        <p>
          Intelligent quizzes that adapt to your learning level
          and help you improve faster.
        </p>
        <div className="role-row">
          <Link to="/login" className="start-btn assessment">Start Assessment</Link>
        </div>
      </section>

      <section className="features">
        <Link className="card feature-card" to="/login">
          <img src={quizImg} alt="quiz" />
          <h3 className="card-link-text">Adaptive Quiz</h3>
        </Link>
        <Link className="card feature-card" to="/login">
          <img src={analyticsImg} alt="analytics" />
          <h3 className="card-link-text">Performance Analytics</h3>
        </Link>
        <Link className="card feature-card" to="/login">
          <img src={learningImg} alt="learning" />
          <h3 className="card-link-text">Smart Learning</h3>
        </Link>
      </section>

      <section className="contact-section">
        <h2>Contact Us</h2>
        <div className="contact-container">
          <div className="contact-item"><h4>Email</h4><p>support@adaptivequiz.com</p></div>
          <div className="contact-item"><h4>Phone</h4><p>+91 9876543210</p></div>
          <div className="contact-item"><h4>Location</h4><p>Odisha, India</p></div>
        </div>
      </section>

      <section className="about-section-summary">
        <div className="about-inner">
          <h2>About Us</h2>
          <p>
            Adaptive Academic Quiz & Assessment Platform uses personalized quizzes, dynamic difficulty, and role-based analytics for students, teachers, and admins. We help learners improve quickly with data-driven feedback and easy classroom oversight.
          </p>
          <p className="small-meta">Scroll down or click “More details” to read full features and mission.</p>
          <Link to="/signup" className="start-btn small">More details</Link>
        </div>
      </section>

      <footer className="footer">© 2026 Adaptive Quiz Platform</footer>
    </div>
  );
}
