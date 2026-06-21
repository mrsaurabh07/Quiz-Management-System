import { useEffect, useState } from "react";
import api from "./api";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");

    api.get(`/api/users/profile/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!user) {
    return <h3>Loading...</h3>;
  }

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2>👤 My Profile</h2>

        <hr />

        <h5>Name: {user.userName}</h5>

        <h5>Email: {user.email}</h5>

        <h5>Role: {user.role}</h5>

      </div>

    </div>
  );
}

export default Profile;