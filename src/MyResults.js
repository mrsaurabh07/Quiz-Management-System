import { useEffect, useState } from "react";
import api from "./api";

function MyResults() {
  const [results, setResults] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    api.get(`/api/results/user/${userId}`)
      .then((res) => setResults(res.data))
      .catch((err) => console.log(err));
  }, [userId]);

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        📋 My Quiz History
      </h2>

      <div className="card shadow p-4">

        <table className="table table-striped">

          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Quiz</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {results.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td>
                <td>{r.quiz?.title}</td>
                <td>
                  <span className="badge bg-success">
                    {r.score}
                  </span>
                </td>
                <td>
                  {r.attemptDate?.replace("T", " ")}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default MyResults;