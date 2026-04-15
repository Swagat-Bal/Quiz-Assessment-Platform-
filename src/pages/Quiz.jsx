import { useLocation, useNavigate } from "react-router-dom";
import "./Quizzes.css";
import { useState } from "react";

const quizzesData = {
  student: [
    { id: 1, title: "Mathematics Basics", difficulty: "Beginner", questions: 10, timeLimit: 15, completed: true, score: 85 },
    { id: 2, title: "Advanced Algebra", difficulty: "Intermediate", questions: 15, timeLimit: 30, completed: false, score: null },
    { id: 3, title: "Calculus Fundamentals", difficulty: "Advanced", questions: 20, timeLimit: 45, completed: false, score: null },
    { id: 4, title: "Geometry Basics", difficulty: "Beginner", questions: 12, timeLimit: 20, completed: true, score: 92 },
  ],
  teacher: [
    { id: 1, title: "Class 10 Mathematics", submissions: 25, avgScore: 78, dueDate: "2026-04-15" },
    { id: 2, title: "Class 11 Physics", submissions: 22, avgScore: 82, dueDate: "2026-04-18" },
    { id: 3, title: "Class 9 English", submissions: 28, avgScore: 75, dueDate: "2026-04-20" },
  ],
  admin: [
    { id: 1, title: "System Quiz 1", totalQuizzes: 156, activeSessions: 12, avgCompletionTime: "28 min" },
    { id: 2, title: "Platform Performance", totalQuizzes: 342, activeSessions: 45, avgCompletionTime: "32 min" },
  ]
};

export default function Quizzes() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "user@domain.com";
  const role = location.state?.role || "student";
  const [filter, setFilter] = useState("all");

  const handleStartQuiz = (quizId) => {
    alert(`Starting quiz ${quizId}...`);
  };

  const handleViewResults = (quizId) => {
    alert(`Viewing results for quiz ${quizId}...`);
  };

  return (
    <div className="quizzes-page">
      <header className="quizzes-header">
        <div>
          <h1>📝 Quizzes</h1>
          <p>Manage and take quizzes</p>
        </div>
        <button className="back-btn" onClick={() => navigate(`/internal/${role}`, { state: { email, role } })}>← Back</button>
      </header>

      {role === "student" && (
        <div className="filter-bar">
          <button className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All Quizzes</button>
          <button className={`filter-btn ${filter === "completed" ? "active" : ""}`} onClick={() => setFilter("completed")}>Completed</button>
          <button className={`filter-btn ${filter === "pending" ? "active" : ""}`} onClick={() => setFilter("pending")}>Pending</button>
        </div>
      )}

      <div className="quiz-grid">
        {quizzesData[role]?.map((quiz) => (
          <div key={quiz.id} className="quiz-card">
            <div className="quiz-header">
              <h3>{quiz.title}</h3>
              <span className={`difficulty-badge ${quiz.difficulty?.toLowerCase() || ""}`}>
                {quiz.difficulty}
              </span>
            </div>

            {role === "student" && (
              <>
                <div className="quiz-info">
                  <p><strong>Questions:</strong> {quiz.questions}</p>
                  <p><strong>Time Limit:</strong> {quiz.timeLimit} minutes</p>
                  <p><strong>Status:</strong> {quiz.completed ? "✅ Completed" : "⏳ Pending"}</p>
                  {quiz.completed && <p><strong>Score:</strong> {quiz.score}%</p>}
                </div>
                <div className="quiz-actions">
                  {quiz.completed ? (
                    <button className="btn-secondary" onClick={() => handleViewResults(quiz.id)}>View Results</button>
                  ) : (
                    <button className="btn-primary" onClick={() => handleStartQuiz(quiz.id)}>Start Quiz</button>
                  )}
                </div>
              </>
            )}

            {role === "teacher" && (
              <>
                <div className="quiz-info">
                  <p><strong>Submissions:</strong> {quiz.submissions}</p>
                  <p><strong>Average Score:</strong> {quiz.avgScore}%</p>
                  <p><strong>Due Date:</strong> {quiz.dueDate}</p>
                </div>
                <div className="quiz-actions">
                  <button className="btn-primary">View Submissions</button>
                  <button className="btn-secondary">Edit</button>
                </div>
              </>
            )}

            {role === "admin" && (
              <>
                <div className="quiz-info">
                  <p><strong>Total Quizzes:</strong> {quiz.totalQuizzes}</p>
                  <p><strong>Active Sessions:</strong> {quiz.activeSessions}</p>
                  <p><strong>Avg Completion:</strong> {quiz.avgCompletionTime}</p>
                </div>
                <div className="quiz-actions">
                  <button className="btn-primary">Analytics</button>
                  <button className="btn-secondary">Manage</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}