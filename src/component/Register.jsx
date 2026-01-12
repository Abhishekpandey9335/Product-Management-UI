import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    const email = user.email.trim().toLowerCase();
    const password = user.password.trim();
    const username = user.username.trim();

    if (!username || !email || !password) {
      setMsg("All fields are required");
      return;
    }

    setMsg("Registration successful!");
    setTimeout(() => navigate("/"), 800);
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4 offset-md-4">
          <div className="card shadow">
            <div className="card-header bg-dark text-white text-center fs-3">Register</div>
            {msg && <p className="text-center text-success mt-2">{msg}</p>}
            <div className="card-body">
              <form onSubmit={handleRegister}>
                <div className="mb-3">
                  <label>Username</label>
                  <input type="text" name="username" className="form-control" value={user.username} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" value={user.email} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Password</label>
                  <input type="password" name="password" className="form-control" value={user.password} onChange={handleChange} />
                </div>
                <button className="btn btn-primary w-100">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
