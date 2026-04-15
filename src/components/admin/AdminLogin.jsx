import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const staticAdmin = {
    email: "admin@gmail.com",
    password: "admin123",
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.email === staticAdmin.email &&
      formData.password === staticAdmin.password
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem(
        "admin",
        JSON.stringify({
          email: staticAdmin.email,
          role: "admin",
        })
      );

      alert("Admin login successful ✅");
      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin email or password");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h1 className="fw-bold text-dark">Admin Login</h1>
                  <p className="text-muted mb-0">
                    Login to access the admin dashboard
                  </p>
                </div>

                {error && (
                  <div className="alert alert-danger text-center">{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Admin Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg rounded-3"
                      placeholder="Enter admin email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg rounded-3"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-3 fw-semibold"
                  >
                    Login as Admin
                  </button>
                </form>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    Static Admin Credentials Only
                  </small>
                </div>
              </div>
            </div>

            <div className="text-center mt-3 text-white">
              <small>Car Scout Admin Panel</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;