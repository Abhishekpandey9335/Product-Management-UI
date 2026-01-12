import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();
    const email = user.email.trim().toLowerCase();
    const password = user.password.trim();
    const name = user.name.trim();

    if (!name || !email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    setMsg("Account created successfully!");
    setTimeout(() => navigate("/"), 800);
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4 offset-md-4">
          <div className="card shadow">
            <div className="card-header bg-dark text-white text-center fs-3">Sign Up</div>
            {msg && <p className="text-center text-success mt-2">{msg}</p>}
            <div className="card-body">
              <form onSubmit={handleSignup}>
                <div className="mb-3">
                  <label>Name</label>
                  <input type="text" name="name" className="form-control" value={user.name} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" value={user.email} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Password</label>
                  <input type="password" name="password" className="form-control" value={user.password} onChange={handleChange} />
                </div>
                <button className="btn btn-success w-100">Sign Up</button>
              </form>
              <p className="mt-3 text-center">
                Already have an account? <Link to="/">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
