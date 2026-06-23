function Navbar({ setPage }) {
  const userName = localStorage.getItem("userName");
  return (
    <nav className="navbar navbar-dark bg-dark px-4 mb-4">

      <span className="navbar-brand">
  🎯 Quiz Management System | Welcome, {userName}
</span>

      <div>

        <button
          className="btn btn-light me-2"
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className="btn btn-warning me-2"
          onClick={() => setPage("quizlist")}
        >
          Quiz
        </button>

        <button
          className="btn btn-success me-2"
          onClick={() => setPage("leaderboard")}
        >
          Leaderboard
        </button>

        <button
          className="btn btn-info me-2"
          onClick={() => setPage("myresults")}
        >
          My Results
        </button>

        {/* ✅ ADD THIS BUTTON HERE */}
        {localStorage.getItem("role") === "ADMIN" && (
  <button
    className="btn btn-secondary me-2"
    onClick={() => setPage("addquestions")}
  >
    Add Questions
  </button>
)}

        {localStorage.getItem("role") === "ADMIN" && (
          <button
            className="btn btn-dark me-2"
            onClick={() => setPage("admin")}
          >
            Admin
          </button>
        )}

        <button
  className="btn btn-primary me-2"
  onClick={() => setPage("profile")}
>
  Profile
</button>

        <button
          className="btn btn-danger"
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;