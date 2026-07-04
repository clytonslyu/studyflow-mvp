import { useState } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import CourseDetail from "./pages/CourseDetail";
import KnowledgeCard from "./pages/KnowledgeCard";
import Quiz from "./pages/Quiz";
import Progress from "./pages/Progress";
import Courses from "./pages/Courses";
import Settings from "./pages/Settings";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="main-layout">
      <aside className="sidebar">
        <div className="logo">
          <h2>StudyFlow</h2>
          <p>MVP</p>
        </div>

        <nav className="nav-menu">
          <button onClick={() => setPage("dashboard")}>🏠 Dashboard</button>
          <button onClick={() => setPage("courses")}>📚 Courses</button>
          <button onClick={() => setPage("progress")}>📈 Progress</button>
          <button onClick={() => setPage("settings")}>⚙️ Settings</button>
        </nav>
      </aside>

     <main className="content">
       {page === "dashboard" && <Dashboard setPage={setPage} />}
       {page === "courses" && <Courses setPage={setPage} />}
       {page === "course" && <CourseDetail setPage={setPage} />}
       {page === "card" && <KnowledgeCard setPage={setPage} />}
       {page === "quiz" && <Quiz setPage={setPage} />}
       {page === "progress" && <Progress setPage={setPage} />}
       {page === "settings" && <Settings setPage={setPage} />}
     </main>
    </div>
  );
}

export default App;