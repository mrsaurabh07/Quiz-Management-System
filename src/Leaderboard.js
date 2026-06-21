import { useEffect, useState } from "react";
import api from "./api";

function Leaderboard() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.get("/api/results/leaderboard")
      .then((res) => setResults(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        🏆 Leaderboard
      </h2>

      <div className="card shadow p-4">

        <table className="table table-striped table-hover">

          <thead className="table-dark">
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Quiz</th>
              <th>Score</th>
            </tr>
          </thead>

          <tbody>
            {results.map((r, index) => (
              <tr key={r.id}>

                <td className="fw-bold">
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : index + 1}
                </td>

                <td>
                  {r.user?.userName}
                </td>

                <td>
                  {r.quiz?.title}
                </td>

                <td>
                  <span className="badge bg-success">
                    {r.score}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Leaderboard;