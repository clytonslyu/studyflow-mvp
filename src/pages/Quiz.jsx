function Quiz({ setPage }) {
  return (
    <div className="app">
      <button className="back-button" onClick={() => setPage("card")}>
        ← Back to Card
      </button>

      <h1>Quiz</h1>
      <p className="subtitle">Test your understanding</p>

      <div className="course-detail-card">
        <h2>What is the main purpose of Artificial Intelligence?</h2>

        <div className="answer-list">
          <button>To store files only</button>
          <button>To perform tasks that require human intelligence</button>
          <button>To replace all computers</button>
          <button>To design websites only</button>
        </div>

        <button className="primary-button" onClick={() => setPage("progress")}>
          Submit Answer
        </button>
      </div>
    </div>
  );
}

export default Quiz;