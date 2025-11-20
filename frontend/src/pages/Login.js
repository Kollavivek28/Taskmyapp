import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};

    if (!form.email) {
      errs.email = "Email is required";
    }

    if (!form.password) {
      errs.password = "Password is required";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const { data } = await API.post("/auth/login", form);
      login(
        { _id: data._id, name: data.name, email: data.email },
        data.token
      );
      navigate("/dashboard");
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay" />
      <div className="container auth-container">
        <div className="row justify-content-center">
          <div className="col-11 col-sm-9 col-md-7 col-lg-5 col-xl-4">
            <div className="card auth-card border-0 shadow-lg">
              <div className="card-body p-4 p-md-5">
                {/* Brand / logo area */}
                <div className="text-center mb-4">
                  <div className="app-logo mb-2">
                    <span className="logo-dot logo-dot-primary"></span>
                    <span className="logo-dot logo-dot-warning"></span>
                    <span className="logo-dot logo-dot-success"></span>
                  </div>
                  <h2 className="fw-bold mb-1">Welcome back 👋</h2>
                  <p className="text-muted mb-0">
                    Login to your Task Dashboard account
                  </p>
                </div>

                {serverError && (
                  <div className="alert alert-danger py-2" role="alert">
                    {serverError}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <div className="input-group input-group-lg auth-input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        name="email"
                        type="email"
                        className={`form-control border-start-0 ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                      />
                      {errors.email && (
                        <div className="invalid-feedback d-block">
                          {errors.email}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-2">
                    <label className="form-label fw-semibold">Password</label>
                    <div className="input-group input-group-lg auth-input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-lock"></i>
                      </span>
                      <input
                        name="password"
                        type="password"
                        className={`form-control border-start-0 ${
                          errors.password ? "is-invalid" : ""
                        }`}
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                      />
                      {errors.password && (
                        <div className="invalid-feedback d-block">
                          {errors.password}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mb-3">
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none text-muted"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button
                    className="btn btn-primary btn-lg w-100 auth-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </button>
                </form>

                <hr className="my-4" />

                <p className="text-center mb-0">
                  <span className="text-muted">New user? </span>
                  <Link to="/register" className="fw-semibold auth-link">
                    Register here
                  </Link>
                </p>
              </div>
            </div>

            <p className="text-center text-light small mt-3 opacity-75">
              Task Dashboard &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;