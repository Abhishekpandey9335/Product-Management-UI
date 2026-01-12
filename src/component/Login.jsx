import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    const email = user.email.trim().toLowerCase();
    const password = user.password.trim();

    if (!email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    // ✅ Simulated login
    if (email === "admin@example.com" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      setMsg("Login successful!");
      setTimeout(() => navigate("/home"), 300);
    } else {
      setMsg("Invalid email or password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4 offset-md-4">
          <div className="card shadow">
            <div className="card-header bg-dark text-white text-center fs-3">Login</div>
            {msg && <p className="text-center mt-2" style={{ color: msg.includes("successful") ? "green" : "red" }}>{msg}</p>}
            <div className="card-body">
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" value={user.email} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Password</label>
                  <input type="password" name="password" className="form-control" value={user.password} onChange={handleChange} />
                </div>
                <button className="btn btn-primary w-100">Login</button>
              </form>
              <p className="mt-3 text-center">
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>
              <p style={{color:"gray", fontSize:"12px"}}>Use: admin@example.com / 1234</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
