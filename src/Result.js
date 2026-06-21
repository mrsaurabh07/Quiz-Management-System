function Result({ score, setPage }) {
  return (
    <div className="container mt-5 text-center">

      <div className="card shadow p-5">

        <h1>🎉 Quiz Completed</h1>

        <h2 className="text-success mt-4">
          Your Score: {score}
        </h2>

        <button
          className="btn btn-primary mt-4"
          onClick={() => setPage("dashboard")}
        >
          Back To Dashboard
        </button>

      </div>

    </div>
  );
}

export default Result;