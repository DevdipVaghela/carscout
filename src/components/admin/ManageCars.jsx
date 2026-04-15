import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";

export const AddCar = () => {

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    await axios.post("http://localhost:5000/api/car/add", data);
    alert("Car Added ✅");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Car Name" />
      <input {...register("price")} placeholder="Price" />
      <input {...register("image")} placeholder="Image URL" />
      <button>Add</button>
    </form>
  );
};