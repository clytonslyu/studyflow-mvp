function KnowledgeCard({ setPage }) {
  return (
    <div className="app">
      <button className="back-button" onClick={() => setPage("course")}>
        ← Back to Course
      </button>

      <h1>Knowledge Card</h1>
      <p className="subtitle">Lecture 1: Introduction to AI</p>

      <div className="course-detail-card">
        <h2>What is Artificial Intelligence?</h2>

        <p>
          Artificial Intelligence is the ability of a computer system to perform
          tasks that normally require human intelligence, such as learning,
          reasoning, problem solving, and decision making.
        </p>

        <h3 className="small-title">Key Concepts</h3>

        <div className="tag-row">
          <span>Learning from data</span>
          <span>Decision making</span>
          <span>Automation</span>
        </div>

        <button className="primary-button" onClick={() => setPage("quiz")}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default KnowledgeCard;