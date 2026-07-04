function Progress({ setPage }) {
  return (
    <div className="app">
      <button className="back-button" onClick={() => setPage("dashboard")}>
        ← Back to Dashboard
      </button>

      <h1>Progress</h1>
      <p className="subtitle">Your StudyFlow learning progress</p>

      <div className="course-detail-card">
        <h2>Great job! 🎉</h2>
        <p>You completed one knowledge card and answered the quiz.</p>

        <div className="progress-box">
          <div>
            <strong>Course Progress</strong>
            <span>75%</span>
          </div>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>

        <button className="primary-button" onClick={() => setPage("dashboard")}>
          Finish Review
        </button>
      </div>
    </div>
  );
}

export default Progress;