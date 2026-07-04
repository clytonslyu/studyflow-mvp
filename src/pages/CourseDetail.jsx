function CourseDetail({ setPage }) {
  return (
    <div className="app">
      <button className="back-button" onClick={() => setPage("dashboard")}>
        ← Back to Dashboard
      </button>

      <h1>Artificial Intelligence</h1>
      <p className="subtitle">8 knowledge cards · 70% complete</p>

      <div className="course-detail-card">
        <h2>Lecture 1: Introduction to AI</h2>
        <p>
          This lecture explains the basic idea of artificial intelligence,
          machine learning, and how AI systems learn from data.
        </p>

        <div className="tag-row">
          <span>Machine Learning</span>
          <span>Easy</span>
          <span>Review</span>
        </div>

        <button className="primary-button" onClick={() => setPage("card")}>
          Open Knowledge Card
        </button>
      </div>
    </div>
  );
}

export default CourseDetail;