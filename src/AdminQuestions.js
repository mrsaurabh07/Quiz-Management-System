import { useEffect, useState } from "react";
import api from "./api";

function AdminQuestions() {
  const [quizzes, setQuizzes] = useState([]);
  const [quizId, setQuizId] = useState("");

  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");

  useEffect(() => {
    api.get("/api/quizzes")
      .then((res) => setQuizzes(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addQuestion = async () => {
    if (!quizId) {
      alert("Select Quiz First");
      return;
    }

    const payload = {
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer
    };

    try {
      await api.post(`/api/questions/quiz/${quizId}`, payload);

      alert("Question Added Successfully");

      setQuestionText("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setCorrectAnswer("");

    } catch (err) {
      console.log(err);
      alert("Failed to add question");
    }
  };

  return (
    <div className="container mt-4">

      <h3 className="text-center mb-4">
        ➕ Add Questions (Admin)
      </h3>

      {/* SELECT QUIZ */}
      <select
        className="form-control mb-3"
        value={quizId}
        onChange={(e) => setQuizId(e.target.value)}
      >
        <option value="">-- Select Quiz --</option>
        {quizzes.map((q) => (
          <option key={q.id} value={q.id}>
            {q.title}
          </option>
        ))}
      </select>

      {/* QUESTION */}
      <input
        className="form-control mb-2"
        placeholder="Question"
        value={questionText}
        onChange={(e) => setQuestionText(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Option A"
        value={optionA}
        onChange={(e) => setOptionA(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Option B"
        value={optionB}
        onChange={(e) => setOptionB(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Option C"
        value={optionC}
        onChange={(e) => setOptionC(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Option D"
        value={optionD}
        onChange={(e) => setOptionD(e.target.value)}
      />

      {/* CORRECT ANSWER */}
      <select
        className="form-control mb-3"
        value={correctAnswer}
        onChange={(e) => setCorrectAnswer(e.target.value)}
      >
        <option value="">Select Correct Answer</option>
        <option value={optionA}>Option A</option>
        <option value={optionB}>Option B</option>
        <option value={optionC}>Option C</option>
        <option value={optionD}>Option D</option>
      </select>

      <button className="btn btn-success w-100" onClick={addQuestion}>
        Add Question
      </button>

    </div>
  );
}

export default AdminQuestions;