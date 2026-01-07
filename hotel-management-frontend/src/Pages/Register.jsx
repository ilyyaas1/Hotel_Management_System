import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../Contexts/AuthContext";
import "../styles/Auth.css";
export default function Register() {
  const emailInput = useRef();
  const nameInput = useRef();
  const passwordInput = useRef();
  const confirmPasswordInput = useRef();
  const { register } = useAuth();
  const [Loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = emailInput.current.value;
    const name = nameInput.current.value;
    const password = passwordInput.current.value;
    const confirmPassword = confirmPasswordInput.current.value;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const response = await register(name, email, password);
    console.log(response);
    if (response.success) {
      navigate("/login");
    } else {
      setError(response.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card border-0 shadow-sm">
        <div className="card-body p-4">
          <h3 className="auth-title mb-1">Create your account</h3>
          <div className="auth-subtitle mb-4">
            Join and manage your bookings with ease
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                ref={emailInput}
                autoComplete="off"
                className="form-control"
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                ref={nameInput}
                autoComplete="off"
                className="form-control"
                placeholder="Your name"
              />
            </div>
            <div className="mb-3 position-relative">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                ref={passwordInput}
                autoComplete="off"
                className="form-control"
                placeholder="At least 6 characters"
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
              <div className="form-text">Use at least 6 characters</div>
            </div>
            <div className="mb-3 position-relative">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                type={showConfirm ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                ref={confirmPasswordInput}
                className="form-control"
                placeholder="Repeat your password"
              />
              <span
                className="password-toggle"
                onClick={() => setShowConfirm((v) => !v)}
              >
                {showConfirm ? "Hide" : "Show"}
              </span>
            </div>
            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" id="terms" />
              <label className="form-check-label" htmlFor="terms">
                I accept the Terms and Conditions
              </label>
            </div>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={Loading}
            >
              {Loading ? "Registering..." : "Create account"}
            </button>
            <div className="text-center mt-3">
              <a href="/login" className="text-decoration-none">
                Already have an account? Sign in
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
