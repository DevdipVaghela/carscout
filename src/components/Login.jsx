import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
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
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        data
      );

      // ✅ store login data
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("isLoggedIn", true);

      alert(res.data.message);

      // ✅ redirect after login
      navigate("/user/home");

    } catch (err) {
      console.log(err);
      alert("Invalid Email or Password ❌");
    }
  };


  return (
    <div className="min-h-screen flex">

      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 h-screen">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
          alt="office"
          className="object-cover w-full h-full"
        />
      </div>

      {/*  FORM */}
      <div className="flex items-center justify-center w-full md:w-1/2 px-6">
        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold mb-2">Welcome Back 👋</h2>
          <p className="text-gray-500 mb-6">Please login to continue</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* EMAIL */}
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border rounded-lg"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format"
                  }
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border rounded-lg"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters"
                  }
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )} 
          <p className="mt-4 text-sm text-center">
                 
               </p>
               <p className="text-center mt-4">
            forgot password ???{" "}
            <span
              onClick={() => navigate("/forgotpassword")}
              className="text-blue-500 cursor-pointer"
            > FORGOT PASSWORD</span>
              
           
          </p>
                   
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
            >
              Login
            </button>
                   
          </form>

          {/* SIGNUP LINK */}
          <p className="mt-4 text-sm text-center">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-blue-500 cursor-pointer"
            >
              Signup
            </span>
          </p>

        </div>
      </div>

    </div>
  );
}