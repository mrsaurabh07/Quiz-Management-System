import { useEffect, useState, useCallback, useRef } from "react";
import { toast } from "react-toastify";
import api from "./api";

function Quiz({ quizId, setPage, setScore }) {

const [questions, setQuestions] = useState([]);
const [current, setCurrent] = useState(0);
const [answers, setAnswers] = useState({});
const [timeLeft, setTimeLeft] = useState(600);
const [warnings, setWarnings] = useState(0);

const videoRef = useRef(null);
const [cameraOn, setCameraOn] = useState(false);

const [fullscreenStarted, setFullscreenStarted] = useState(false);


const user = {
id: Number(localStorage.getItem("userId"))
};

const submitQuiz = useCallback(async () => {

const formattedAnswers = Object.keys(answers).map((qid) => ({
  questionId: Number(qid),
  selectedAnswer: answers[qid]
}));

const payload = {
  userId: user.id,
  quizId,
  answers: formattedAnswers
};

try {

  const res = await api.post(
    "/api/results/submit",
    payload
  );

if (videoRef.current?.srcObject) {
  const tracks = videoRef.current.srcObject.getTracks();
  tracks.forEach(track => track.stop());
  setCameraOn(false);
}  

  setScore(res.data.score);
  setPage("result");

} catch (err) {
  console.log(err);
  toast.error("Submit Failed");
}


}, [answers, quizId, user.id, setPage, setScore]);

useEffect(() => {


if (!quizId) return;

api.get(`/api/questions/quiz/${quizId}`)
  .then((res) => {

    setQuestions(res.data);
    setCurrent(0);
    setAnswers({});
    const totalQuestions = res.data.length;
    setTimeLeft(totalQuestions * 60);
    setWarnings(0);
  //   document.documentElement
  // .requestFullscreen()
  // .catch(() => {});

  })
  .catch(console.log);


}, [quizId]);

useEffect(() => {


if (questions.length === 0) return;

const timer = setInterval(() => {

  setTimeLeft((prev) => {

    if (prev <= 1) {

      clearInterval(timer);
      submitQuiz();
      return 0;
    }

    return prev - 1;
  });

}, 1000);

return () => clearInterval(timer);


}, [questions, submitQuiz]);

useEffect(() => {


const handleVisibility = () => {

  console.log("Visibility Changed:", document.hidden);

  if (document.hidden) {

    setWarnings(prev => {

      const count = prev + 1;

      toast.warning(`Warning ${count}/3 - Tab switching detected`);

      if (count >= 3) {
        toast.error("Quiz Auto Submitted");
        submitQuiz();
      }

      return count;
    });
  }
};

document.addEventListener(
  "visibilitychange",
  handleVisibility
);

return () =>
  document.removeEventListener(
    "visibilitychange",
    handleVisibility
  );


}, [submitQuiz]);

useEffect(() => {


const handleFullscreen = () => {

  if (!fullscreenStarted) return;

  if (!document.fullscreenElement) {

    setWarnings(prev => {

      const count = prev + 1;

      toast.warning(`Warning ${count}/3 - Fullscreen exited`);

      if (count >= 3) {

        toast.error("Quiz Auto Submitted");
        submitQuiz();
      }

      return count;
    });
  }
};

document.addEventListener(
  "fullscreenchange",
  handleFullscreen
);

return () =>
  document.removeEventListener(
    "fullscreenchange",
    handleFullscreen
  );


}, [submitQuiz, fullscreenStarted]);


useEffect(() => {

  if (questions.length === 0) return;

  let stream;

  const startCamera = async () => {

    try {

      stream = await navigator.mediaDevices.getUserMedia({
        video: true
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraOn(true);

    } catch (err) {

      console.log(err);
      toast.error("Camera access denied");

    }
  };

  startCamera();

  return () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

}, [questions]);

const handleAnswer = (qid, answer) => {


setAnswers((prev) => ({
  ...prev,
  [qid]: answer
}));


};



// new   

useEffect(() => {

  const handleBlur = () => {

    setWarnings(prev => {

      const count = prev + 1;

      toast.warning(`Warning ${count}/3 - Window focus lost`);

      if (count >= 3) {
        toast.error("Quiz Auto Submitted");
        submitQuiz();
      }

      return count;
    });

  };

  window.addEventListener("blur", handleBlur);

  return () =>
    window.removeEventListener("blur", handleBlur);

}, [submitQuiz]);

useEffect(() => {

  const disableRightClick = (e) => {
    e.preventDefault();
  };

  document.addEventListener(
    "contextmenu",
    disableRightClick
  );

  return () =>
    document.removeEventListener(
      "contextmenu",
      disableRightClick
    );

}, []);


useEffect(() => {

  const preventCopy = (e) => {
    e.preventDefault();
  };

  document.addEventListener("copy", preventCopy);
  document.addEventListener("paste", preventCopy);

  return () => {
    document.removeEventListener("copy", preventCopy);
    document.removeEventListener("paste", preventCopy);
  };

}, []);

if (!quizId) return <h3>Please select quiz</h3>;

if (questions.length === 0)
return <h3>Loading...</h3>;

const q = questions[current];

const progress =
  ((current + 1) / questions.length) * 100;

const minutes = Math.floor(timeLeft / 60);
const seconds = timeLeft % 60;



return ( <div className="container mt-5">


  <div
  style={{
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: 9999
  }}
>

  <div
    className="card p-2 shadow"
    style={{
      width: "220px"
    }}
  >

    <h6 className="text-center">
      📷 Camera Monitor
    </h6>

    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      style={{
        width: "100%",
        borderRadius: "10px"
      }}
    />

    <small className="text-center d-block mt-2">
      {cameraOn
        ? "🟢 Camera Active"
        : "🔴 Camera Off"}
    </small>

  </div>

</div>


{!fullscreenStarted && (
  <div className="text-center mb-3">
    <button
      className="btn btn-danger"
      onClick={() => {
        document.documentElement
          .requestFullscreen()
          .then(() => setFullscreenStarted(true))
          .catch(() => toast.error("Fullscreen blocked"));
      }}
    >
      Start Quiz Fullscreen
    </button>
  </div>
)}


  <h5 className="text-warning text-center">
    Warnings: {warnings}/3
  </h5>

  <h4 className="text-danger text-center fw-bold">
  ⏰ Time Left:
  {" "}
  {minutes}:{seconds.toString().padStart(2, "0")}
</h4>

  <h3 className="text-center mb-3">
  Question {current + 1} / {questions.length}
</h3>


<h5 className="text-center mb-3">
Answered: {Object.keys(answers).length} / {questions.length}
</h5>

<div
  className="progress mb-4"
  style={{ height: "25px" }}
>
  <div
    className="progress-bar progress-bar-striped progress-bar-animated"
    role="progressbar"
    style={{
      width: `${progress}%`
    }}
  >
    {Math.round(progress)}%
  </div>
</div>

  <div className="card p-3 mb-4 shadow">

  <h5 className="mb-3">
    Question Navigation
  </h5>

  <div className="d-flex flex-wrap gap-2">

    {questions.map((question, index) => (

      <button
        key={question.id}
        className={`btn ${
          current === index
            ? "btn-primary"
            : answers[question.id]
            ? "btn-success"
            : "btn-outline-secondary"
        }`}
        onClick={() => setCurrent(index)}
      >
        {index + 1}
      </button>

    ))}

  </div>

</div>

<div className="card p-4 shadow">

  <h5 className="mb-4">
    {q.questionText}
  </h5>

  {["optionA", "optionB", "optionC", "optionD"].map((opt) => (

    <div key={opt} className="form-check mb-3">

      <input
        type="radio"
        className="form-check-input"
        checked={answers[q.id] === q[opt]}
        onChange={() =>
          handleAnswer(q.id, q[opt])
        }
      />

      <label className="form-check-label">
        {q[opt]}
      </label>

    </div>

  ))}

</div>


  <div className="d-flex justify-content-between mt-4">

    <button
      className="btn btn-secondary"
      disabled={current === 0}
      onClick={() => setCurrent(current - 1)}
    >
      Prev
    </button>

    {current === questions.length - 1 ? (

      <button
        className="btn btn-success"
       onClick={() => {
  if(window.confirm("Are you sure you want to submit?")){
    submitQuiz();
  }
}}
      >
        Submit
      </button>

    ) : (

      <button
        className="btn btn-primary"
        onClick={() =>
          setCurrent(current + 1)
        }
      >
        Next
      </button>

    )}

  </div>

</div>


);
}

export default Quiz;
