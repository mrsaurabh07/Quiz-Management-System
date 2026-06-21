import { useEffect, useState } from "react";
import api from "./api";

function Admin() {
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quizzes, setQuizzes] = useState([]);

  // ---------------- USERS ----------------

  const loadUsers = () => {
    api.get("/api/admin/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  };

  // ---------------- QUIZZES ----------------

  const loadQuizzes = () => {
    api.get("/api/quizzes")
      .then((res) => setQuizzes(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadUsers();
    loadQuizzes();
  }, []);

  // ---------------- USER ACTIONS ----------------

  // const deleteUser = async (id) => {
  //   try {
  //     await api.delete(`/api/admin/users/${id}`);
  //     loadUsers();
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  const deleteUser = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/api/admin/users/${id}`);

    alert("User deleted successfully ✅");

    loadUsers();

  } catch (err) {
    console.log(err);
    alert("Failed to delete user ❌");
  }
};

  const makeAdmin = async (id) => {
    try {
      await api.put(`/api/admin/users/${id}/role?role=ADMIN`);
      loadUsers();
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- CREATE QUIZ ----------------

  const createQuiz = async () => {

  if (!title.trim()) {
    alert("Quiz title cannot be empty");
    return;
  }

  if (!description.trim()) {
    alert("Quiz description cannot be empty");
    return;
  }

  try {

    await api.post("/api/quizzes", {
      title,
      description
    });

    alert("Quiz Created Successfully");

    setTitle("");
    setDescription("");

    loadQuizzes();

  } catch (err) {
    console.log(err);
    alert("Failed to create quiz");
  }
};

  // ---------------- UI ----------------

  return (
    <div className="container mt-5">

      <div className="card shadow-lg p-4">

        <h2 className="mb-4 text-center">
          👨‍💼 Admin Panel
        </h2>

        {/* CREATE QUIZ SECTION */}
        <div className="card p-3 mb-4">
          <h4>Create Quiz</h4>

          <input
            className="form-control mb-2"
            placeholder="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="btn btn-primary" onClick={createQuiz}>
            Create Quiz
          </button>
        </div>

        {/* USERS TABLE */}
        <h4 className="mb-3">Users</h4>

        <table className="table table-striped table-hover">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>

                <td>{u.id}</td>
                <td>{u.userName}</td>
                <td>{u.email}</td>

                <td>
                  <span
                    className={
                      u.role === "ADMIN"
                        ? "badge bg-danger"
                        : "badge bg-primary"
                    }
                  >
                    {u.role}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => makeAdmin(u.id)}
                  >
                    Make Admin
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                  
                </td>

              </tr>
            ))}
          </tbody>

        </table>

        {/* QUIZ LIST */}
        <h4 className="mt-4">Quizzes</h4>

        <ul className="list-group">
          {quizzes.map((q) => (
            <li key={q.id} className="list-group-item">
              {q.title} - {q.description}
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default Admin;