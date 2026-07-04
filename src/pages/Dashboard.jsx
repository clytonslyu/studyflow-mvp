function Dashboard({ setPage }) {
  return (
    <div className="app">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="subtitle">Welcome back, Jianqiao. Here is your study overview.</p>
        </div>

        <button className="primary-button" onClick={() => setPage("courses")}>
          View Courses
        </button>
      </div>

      <section className="hero-card">
        <div>
          <h2>Continue Learning</h2>
          <p>Artificial Intelligence · Lecture 1: Introduction to AI</p>
        </div>

        <button onClick={() => setPage("course")}>Continue</button>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <h3>Courses</h3>
          <p>4</p>
        </div>

        <div className="stat-card">
          <h3>Knowledge Cards</h3>
          <p>18</p>
        </div>

        <div className="stat-card">
          <h3>Quiz Score</h3>
          <p>82%</p>
        </div>

        <div className="stat-card">
          <h3>Study Streak</h3>
          <p>5 days</p>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="panel-card">
          <h2>Today&apos;s Review</h2>

          <div className="review-item">
            <div>
              <strong>Artificial Intelligence</strong>
              <p>3 cards to review</p>
            </div>
            <button onClick={() => setPage("card")}>Review</button>
          </div>

          <div className="review-item">
            <div>
              <strong>Agile Development</strong>
              <p>2 cards to review</p>
            </div>
            <button>Review</button>
          </div>
        </section>

        <section className="panel-card">
          <h2>Recent Activity</h2>

          <div className="activity-item">
            <span>✅</span>
            <p>Completed AI quiz with 82%</p>
          </div>

          <div className="activity-item">
            <span>📝</span>
            <p>Reviewed 5 knowledge cards yesterday</p>
          </div>

          <div className="activity-item">
            <span>📚</span>
            <p>Opened Agile Development course</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;