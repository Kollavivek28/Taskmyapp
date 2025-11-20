import React, { useEffect, useState } from "react";
import API from "../api";

const Profile = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/users/me");
        setForm({ name: data.name, email: data.email });
      } catch (error) {
        console.error("Profile fetch error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.email) errs.email = "Email is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSaving(true);
      await API.put("/users/me", form);
      setMessage("Profile updated successfully");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell page-shell-light">
        <div className="container page-inner">
          <div className="skeleton-card mb-3" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell page-shell-light">
      <div className="container page-inner">
        {/* Header */}
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
          <div>
            <h1 className="page-title mb-1">Profile</h1>
            <p className="page-subtitle mb-0">
              Manage your personal information and account details.
            </p>
          </div>
          <div className="d-none d-md-flex align-items-center gap-2">
            <span className="badge bg-primary-soft small">
              <i className="bi bi-person-badge me-1" />
              Keep your information up to date
            </span>
          </div>
        </div>

        {/* Profile Card */}
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card glass-card h-100">
              <div className="card-body text-center">
                <div className="avatar-circle mb-3" style={{ margin: "0 auto" }}>
                  {form.name?.charAt(0)?.toUpperCase() ||
                    form.email?.charAt(0)?.toUpperCase()}
                </div>
                <h5 className="mb-1">{form.name || "Your name"}</h5>
                <p className="text-muted small mb-3">{form.email}</p>
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  <span className="badge bg-secondary-soft text-muted small">
                    <i className="bi bi-shield-check me-1" />
                    Secure account
                  </span>
                  <span className="badge bg-success-soft small">
                    <i className="bi bi-check2-circle me-1" />
                    Active user
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card glass-card h-100">
              <div className="card-body">
                <h5 className="card-title mb-3">Account details</h5>

                {message && (
                  <div
                    className={`alert ${
                      message.toLowerCase().includes("fail")
                        ? "alert-danger"
                        : "alert-success"
                    } py-2`}
                    role="alert"
                  >
                    {message}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-person" />
                      </span>
                      <input
                        name="name"
                        className={`form-control border-start-0 ${
                          errors.name ? "is-invalid" : ""
                        }`}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                      />
                    </div>
                    {errors.name && (
                      <div className="invalid-feedback d-block">
                        {errors.name}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-envelope" />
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
                    </div>
                    {errors.email && (
                      <div className="invalid-feedback d-block">
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="d-flex justify-content-end">
                    <button
                      className="btn btn-primary auth-btn px-4"
                      disabled={saving}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>

                <hr className="my-4" />

                <p className="text-muted small mb-0">
                  Your email is used for login and important notifications.
                  Make sure it’s always valid and accessible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;