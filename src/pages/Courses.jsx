function Courses({ setPage }) {
  return (
    <div className="app">
      <h1>Courses</h1>
      <p className="subtitle">Browse and manage your study courses.</p>

      <div className="course-grid">
        <button className="course-card" onClick={() => setPage("course")}>
          <h3>Artificial Intelligence</h3>
          <p>8 cards · 70% complete</p>
        </button>

        <button className="course-card">
          <h3>Agile Development</h3>
          <p>5 cards · 60% complete</p>
        </button>

        <button className="course-card">
          <h3>Web Development</h3>
          <p>3 cards · 45% complete</p>
        </button>

        <button className="course-card">
          <h3>Mathematics</h3>
          <p>2 cards · 30% complete</p>
        </button>
      </div>
    </div>
  );
}

export default Courses;