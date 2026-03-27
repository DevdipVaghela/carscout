import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export const VerifyOtp = () => {

  const { register, handleSubmit } = useForm();
  const location = useLocation();
  const navigate = useNavigate();

  const userData = location.state;

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/verifyotp",
        {
          ...userData,
          otp: data.otp
        }
      );

      alert(res.data.message);
      navigate("/");

    } catch (err) {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Enter OTP</h2>
      <input {...register("otp")} placeholder="OTP" />
      <button type="submit">Verify</button>
    </form>
  );
};