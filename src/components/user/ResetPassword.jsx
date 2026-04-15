import API from "../../services/Api"; 
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export const ResetPassword = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const location = useLocation();
  const navigate = useNavigate();
  
 
  const email = location.state?.email;
  useEffect(() => {
  if (!email) {
    alert("Invalid access ❌");
    navigate("/forgotpassword");
  }
}, [email, navigate]);

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/user/resetpassword", {
  email,
  password: data.password
});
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
          placeholder="New Password"
         
         className="text-gray-500 mb-6"  
         {...register("password", {
  required: "Password required",
  minLength: {
    value: 6,
    message: "Minimum 6 characters"
  }
})}

        />
        {errors?.password && (
  <p className="text-red-500 text-sm">
    {errors.password.message}
  </p>
)}
        <button type="submit" className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600">Reset</button>
      </form>
    </div>
    </div>
    </div>
    </div>
  );
};