import { useLocation, useNavigate } from "react-router-dom";
import "./Analytics.css";
import { useState } from "react";

const analyticsData = {
  student: {
    overallProgress: 72,
    completedQuizzes: 12,
    totalQuizzes: 18,
    averageScore: 81,
    strengths: ["Mathematics", "Science", "Problem Solving"],
    weaknesses: ["Essay Writing", "Languages"],
    recentActivity: [
      { date: "2026-04-07", activity: "Completed Mathematics Basics", score: 85 },
      { date: "2026-04-06", activity: "Started Algebra course", score: null },
      { date: "2026-04-05", activity: "Completed Geometry Basics", score: 92 },
    ]
  },
  teacher: {
    classesManaged: 5,
    totalStudents: 142,
    averageClassScore: 78,
    topPerformers: ["Alex Johnson", "Sarah Smith", "Michael Brown"],
    strugglingStudents: ["Emma Wilson", "Chris Lee"],
    recentGrades: [
      { student: "Alex Johnson", quiz: "Math Quiz 1", score: 92, date: "2026-04-07" },
      { student: "Sarah Smith", quiz: "Science Quiz 1", score: 88, date: "2026-04-06" },
      { student: "Emma Wilson", quiz: "English Quiz 1", score: 65, date: "2026-04-05" },
    ]
  },
  admin: {
    totalUsers: 324,
    activeUsers: 89,
    newUsersThisMonth: 23,
    platformUptime: 99.8,
    topCourses: ["Mathematics", "Science", "English"],
    systemHealth: {
      cpu: 45,
      memory: 62,
      database: 71
    }
  }
};

export default function Analytics() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "user@domain.com";
  const role = location.state?.role || "student";
  const [timeRange, setTimeRange] = useState("month");
  const data = analyticsData[role];

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div>
          <h1>📊 Analytics Dashboard</h1>
          <p>Track performance and insights</p>
        </div>
        <button className="back-btn" onClick={() => navigate(`/internal/${role}`, { state: { email, role } })}>← Back</button>
      </header>

      <div className="time-range-selector">
        <button className={`range-btn ${timeRange === "week" ? "active" : ""}`} onClick={() => setTimeRange("week")}>Week</button>
        <button className={`range-btn ${timeRange === "month" ? "active" : ""}`} onClick={() => setTimeRange("month")}>Month</button>
        <button className={`range-btn ${timeRange === "year" ? "active" : ""}`} onClick={() => setTimeRange("year")}>Year</button>
      </div>

      <div className="analytics-grid">
        {role === "student" && (
          <>
            <div className="stat-card">
              <h3>Overall Progress</h3>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${data.overallProgress}%` }}></div>
              </div>
              <p className="stat-value">{data.overallProgress}%</p>
            </div>

            <div className="stat-card">
              <h3>Quizzes Completed</h3>
              <p className="stat-value">{data.completedQuizzes}/{data.totalQuizzes}</p>
              <p className="stat-desc">Keep going!</p>
            </div>

            <div className="stat-card">
              <h3>Average Score</h3>
              <p className="stat-value">{data.averageScore}%</p>
              <p className="stat-desc">Great performance!</p>
            </div>

            <div className="card-full">
              <h3>📈 Strengths</h3>
              <div className="tag-list">
                {data.strengths.map((skill) => <span key={skill} className="tag strength">{skill}</span>)}
              </div>
            </div>

            <div className="card-full">
              <h3>⚠️ Areas to Improve</h3>
              <div className="tag-list">
                {data.weaknesses.map((skill) => <span key={skill} className="tag weakness">{skill}</span>)}
              </div>
            </div>

            <div className="card-full">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {data.recentActivity.map((item, idx) => (
                  <div key={idx} className="activity-item">
                    <span className="date">{item.date}</span>
                    <span className="activity">{item.activity}</span>
                    {item.score && <span className="score">{item.score}%</span>}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {role === "teacher" && (
          <>
            <div className="stat-card">
              <h3>Classes Managed</h3>
              <p className="stat-value">{data.classesManaged}</p>
            </div>

            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-value">{data.totalStudents}</p>
            </div>

            <div className="stat-card">
              <h3>Average Class Score</h3>
              <p className="stat-value">{data.averageClassScore}%</p>
            </div>

            <div className="card-full">
              <h3>🌟 Top Performers</h3>
              <ul className="student-list">
                {data.topPerformers.map((student) => <li key={student}>✓ {student}</li>)}
              </ul>
            </div>

            <div className="card-full">
              <h3>⚠️ Students Needing Support</h3>
              <ul className="student-list alert">
                {data.strugglingStudents.map((student) => <li key={student}>⚠ {student}</li>)}
              </ul>
            </div>
          </>
        )}

        {role === "admin" && (
          <>
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-value">{data.totalUsers}</p>
            </div>

            <div className="stat-card">
              <h3>Active Users Today</h3>
              <p className="stat-value">{data.activeUsers}</p>
            </div>

            <div className="stat-card">
              <h3>New Users (This Month)</h3>
              <p className="stat-value">{data.newUsersThisMonth}</p>
            </div>

            <div className="stat-card">
              <h3>Platform Uptime</h3>
              <p className="stat-value">{data.platformUptime}%</p>
            </div>

            <div className="card-full">
              <h3>Top Courses</h3>
              <div className="tag-list">
                {data.topCourses.map((course) => <span key={course} className="tag">{course}</span>)}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}