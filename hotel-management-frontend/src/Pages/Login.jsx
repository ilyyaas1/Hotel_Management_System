import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const inputEmail = useRef();
  const inputPassword = useRef();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const email = inputEmail.current.value;
    const password = inputPassword.current.value;
    const result = await login(email, password);
    const role = localStorage.getItem("role");

    if (result.success && role === "user") {
      navigate("/");
    } else if (result.success && role === "admin") {
      navigate("/admin/dashboard");
    } else {
      setError(result.message || "Login failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card">
        <div className="card-body">
          <h2 className="card-title text-center mb-4">Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email:
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                ref={inputEmail}
                placeholder="Enter your email"
                autoComplete="off"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password:
              </label>
              <input
                type="password"
                className={`form-control `}
                id="password"
                ref={inputPassword}
                placeholder="Enter your password"
                autoComplete="off"
              />
            </div>
            {error && <div className="danger  mb-3">{error}</div>}
            <button
              type="submit"
              variant="primary"
              size="lg"
              className="w-100"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="mt-3 text-center">
              <Link to="/register" className="text-decoration-none">
                Don't have an account? Register here
              </Link>
            </div>

            <div className="mt-2 text-center">
              <Link to="/forgot-password" className="text-decoration-none">
                Forgot your password?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
