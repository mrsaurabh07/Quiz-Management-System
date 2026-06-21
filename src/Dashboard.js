import { useEffect, useState } from "react";
import api from "./api";

function Dashboard({ setPage }) {
  const [data, setData] = useState({
    users: 0,
    quizzes: 0,
    questions: 0,
    results: 0,
  });

  useEffect(() => {
    api.get("/api/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const userName = localStorage.getItem("userName");

  return (
    <div className="container mt-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">
          📊 Quiz Management Dashboard
        </h1>

        <p className="text-muted">
  Welcome, {userName}
</p>
      </div>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card border-0 shadow-lg text-center p-4">
            <div style={{ fontSize: "50px" }}>👤</div>
            <h2 className="fw-bold text-primary">
              {data.users}
            </h2>
            <h5>Total Users</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-lg text-center p-4">
            <div style={{ fontSize: "50px" }}>📝</div>
            <h2 className="fw-bold text-success">
              {data.quizzes}
            </h2>
            <h5>Total Quizzes</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-lg text-center p-4">
            <div style={{ fontSize: "50px" }}>❓</div>
            <h2 className="fw-bold text-warning">
              {data.questions}
            </h2>
            <h5>Questions</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-lg text-center p-4">
            <div style={{ fontSize: "50px" }}>🏆</div>
            <h2 className="fw-bold text-danger">
              {data.results}
            </h2>
            <h5>Attempts</h5>
          </div>
        </div>

      </div>

      <div className="card border-0 shadow-lg mt-5">
        <div className="card-body text-center p-5">

          <h3>🚀 Ready to Test Your Knowledge?</h3>

          <p className="text-muted">
            Start a quiz and see your score on the leaderboard.
          </p>

          <button
            className="btn btn-primary me-3"
            onClick={() => setPage("quizlist")}
          >
            Start Quiz
          </button>

          <button
            className="btn btn-success"
            onClick={() => setPage("leaderboard")}
          >
            View Leaderboard
          </button>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;