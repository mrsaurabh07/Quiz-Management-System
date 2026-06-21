import { useEffect, useState } from "react";
import api from "./api";

function QuizList({ setSelectedQuiz, setPage }) {

const [quizzes, setQuizzes] = useState([]);

useEffect(() => {
api.get("/api/quizzes")
.then((res) => setQuizzes(res.data))
.catch((err) => console.log(err));
}, []);

const startQuiz = async (quizId) => {


try {

  if (document.documentElement.requestFullscreen) {
    await document.documentElement.requestFullscreen();
  }

  setSelectedQuiz(quizId);
  setPage("quiz");

} catch (err) {

  console.log(err);

  alert(
    "Please allow fullscreen mode before starting the exam."
  );
}


};

return ( <div className="container mt-5">


  <h2 className="text-center fw-bold mb-5">
    📚 Choose Your Quiz
  </h2>

  <div className="row">

    {quizzes.map((quiz) => (

      <div
        className="col-lg-4 col-md-6 mb-4"
        key={quiz.id}
      >

        <div
          className="card shadow border-0 h-100"
          style={{ borderRadius: "20px" }}
        >

          <div className="card-body text-center">

            <h4 className="fw-bold text-primary">
              {quiz.title}
            </h4>

            <p className="text-muted">
              {quiz.description}
            </p>

            <button
              className="btn btn-primary px-4"
              onClick={() => startQuiz(quiz.id)}
            >
              🚀 Start Quiz
            </button>

          </div>

        </div>

      </div>

    ))}

  </div>

</div>

);
}

export default QuizList;
