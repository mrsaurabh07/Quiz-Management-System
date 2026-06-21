import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Quiz from "./Quiz";
import QuizList from "./QuizList";
import Leaderboard from "./Leaderboard";
import Admin from "./Admin";
import Result from "./Result";
import MyResults from "./MyResults";
import Navbar from "./Navbar";
import Profile from "./Profile";
import AdminQuestions from "./AdminQuestions";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [score, setScore] = useState(null); // ✅ FIX ADDED

  const isLoggedIn = !!localStorage.getItem("token");

  if (!isLoggedIn) {
    if (page === "register") {
      return <Register onBack={() => setPage("login")} />;
    }

    return (
      <Login
        onLogin={() => setPage("dashboard")}
        onRegister={() => setPage("register")}
      />
    );
  }

  return (
    <div className="container-fluid p-4">

      <Navbar setPage={setPage} />

      {page === "dashboard" && <Dashboard setPage={setPage} />}

      {page === "quizlist" && (
        <QuizList
          setSelectedQuiz={setSelectedQuiz}
          setPage={setPage}
        />
      )}

      {page === "quiz" && (
        <Quiz
          quizId={selectedQuiz}
          setPage={setPage}
          setScore={setScore}   // ✅ FIX
        />
      )}

      {page === "leaderboard" && <Leaderboard />}

      {page === "myresults" && <MyResults />}

      {page === "admin" && <Admin />}

      {page === "result" && (
        <Result score={score} setPage={setPage} />
      )}

      {page === "profile" && <Profile />}

      {page === "addquestions" &&
  localStorage.getItem("role") === "ADMIN" && (
    <AdminQuestions />
)}

<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnHover
/>

    </div>
  );
}

export default App;