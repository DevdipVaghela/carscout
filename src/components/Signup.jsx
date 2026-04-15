import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";

export default function Signup() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/user/register", data);

      alert(res.data.message);

      delete data.confirmPassword;
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/");

    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* LEFT IMAGE */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="signup"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* RIGHT FORM */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div className="card shadow p-4" style={{ width: "100%", maxWidth: "420px" }}>

            <h3 className="text-center mb-2">Create Account 🚀</h3>
            <p className="text-center text-muted mb-4">Signup to get started</p>

            <form onSubmit={handleSubmit(onSubmit)}>

              {/* NAME */}
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full Name"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 3,
                      message: "Minimum 3 characters"
                    }
                  })}
                />
                {errors.name && (
                  <small className="text-danger">{errors.name.message}</small>
                )}
              </div>

              {/* EMAIL */}
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email format"
                    }
                  })}
                />
                {errors.email && (
                  <small className="text-danger">{errors.email.message}</small>
                )}
              </div>

              {/* PASSWORD */}
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters"
                    }
                  })}
                />
                {errors.password && (
                  <small className="text-danger">{errors.password.message}</small>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  {...register("confirmPassword", {
                    required: "Confirm your password",
                    validate: (value) =>
                      value === password || "Passwords do not match"
                  })}
                />
                {errors.confirmPassword && (
                  <small className="text-danger">
                    {errors.confirmPassword.message}
                  </small>
                )}
              </div>
              <div className="mb-3">
                <select
                  className="form-control"
                  {...register("role", {
                    required: "Role is required"
                  })}
                >
                  <option value="">Select Role</option>
                  <option value="buyer">Buyer</option>
                  <option value="seller">Seller</option>
                </select>
                {errors.role && (
                  <small className="text-danger">{errors.role.message}</small>
                )}
              </div>

              {/* BUTTON */}
              <button className="btn btn-success w-100 mb-3">
                Signup
              </button>

            </form>

            {/* LOGIN LINK */}
            <p className="text-center">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/")}
                className="text-primary"
                style={{ cursor: "pointer" }}
              >
                Login
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}