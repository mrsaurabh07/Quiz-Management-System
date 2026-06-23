import { useEffect, useState } from "react";
import api from "./api";

function Profile() {

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {

    api.get(`/api/users/profile/${userId}`)
      .then((res) => {
        setUserName(res.data.userName);
        setEmail(res.data.email);
        setRole(res.data.role);
      })
      .catch(console.log);

  }, [userId]);

  const updateProfile = async () => {

    try {

      await api.put(`/api/users/profile/${userId}`, {
        userName,
        email
      });

      localStorage.setItem("userName", userName);

      alert("Profile Updated Successfully");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2>👤 My Profile</h2>

        <hr />

        <label>Name</label>
        <input
          className="form-control mb-3"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <label>Email</label>
        <input
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Role</label>
        <input
          className="form-control mb-3"
          value={role}
          disabled
        />

        <button
          className="btn btn-success"
          onClick={updateProfile}
        >
          Update Profile
        </button>

      </div>

    </div>
  );
}

export default Profile;