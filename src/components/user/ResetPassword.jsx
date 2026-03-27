import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export const ResetPassword = () => {

  const { register, handleSubmit } = useForm();
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/resetpassword",
        {
          email,
          password: data.password
        }
      );

      alert(res.data.message);
      navigate("/");

    } catch (err) {
      alert("Error ❌");
    }
  };

  return (
     <div className="min-h-screen flex">

      {/* LEFT IMAGE */}
      <div className="hidden md:flex w-1/2 h-screen">
        <img
          src="https://images4.alphacoders.com/686/686332.jpg"
          alt="forgot"
          className="object-cover w-full h-full"
        />
      </div>
     <div className="flex items-center justify-center w-full md:w-1/2 px-6">
        <div className="w-full max-w-md">
    
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
        <input
          type="password"
          {...register("password")}
         className="text-gray-500 mb-6"  placeholder="New Password"
        />
        <button type="submit" className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600">Reset</button>
      </form>
    </div>
    </div>
    </div>
    </div>
  );
};