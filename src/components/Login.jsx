import React from "react";
import { useForm } from "react-hook-form";
import API from "../services/Api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/user/login", data);

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("isLoggedIn", true);

      alert(res.data.message);
      
      if (res.data.user.role === "seller") {
        navigate("/seller/sellerabout");
      } else if (res.data.user.role === "buyer") {
        navigate("/user/home");
      } else if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/home");
      }
    
    } catch (err) {
      console.log(err);
      alert("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* LEFT IMAGE */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
            alt="office"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* RIGHT FORM */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>

            <h3 className="text-center mb-2">Welcome Back 👋</h3>
            <p className="text-center text-muted mb-4">Login to continue</p>

            <form onSubmit={handleSubmit(onSubmit)}>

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
                  <small className="text-danger">
                    {errors.email.message}
                  </small>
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
                  <small className="text-danger">
                    {errors.password.message}
                  </small>
                )}
              </div>

              {/* FORGOT PASSWORD */}
              <div className="mb-3 text-end">
                <span
                  onClick={() => navigate("/forgotpassword")}
                  className="text-primary cursor-pointer"
                  style={{ cursor: "pointer" }}
                >
                  Forgot Password?
                </span>
              </div>

              {/* BUTTON */}
              <button className="btn btn-primary w-100 mb-3">
                Login
              </button>

            </form>

            {/* SIGNUP */}
            <p className="text-center">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-primary"
                style={{ cursor: "pointer" }}
              >
                Signup
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}