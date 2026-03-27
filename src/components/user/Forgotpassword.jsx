import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const Forgotpassword = () => {

  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()

  const submitHandler = async (data) => {
    try {
      console.log("Email:", data)

      const res = await axios.post(
        "http://localhost:5000/api/user/forgotpassword", // ✅ FIXED URL
        data
      )

      console.log(res.data)
      alert(res.data.message)

      if (res.status === 200) {
        // ✅ redirect to reset page
        navigate("/reset", { state: { email: data.email } })
      }

    } catch (err) {
      console.log(err)
      alert("User not found ❌")
    }
  }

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

      {/* FORM */}
      <div className="flex items-center justify-center w-full md:w-1/2 px-6">
        <div className="w-full max-w-md">

          <h1 className="text-3xl font-bold mb-2">Forgot Password 🔑</h1>
          <p className="text-gray-500 mb-6">
            Enter your email to reset password
          </p>

          <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">

            {/* EMAIL */}
            <div>
              <input
                type="email"
                placeholder="Enter your email"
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

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
            >
              Send Reset Link
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}