import axios from "axios";

const API = "http://localhost:5000/api/cars";

export const addCar = async (carData) => {
  const response = await axios.post(`${API}/add`, carData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getAllCars = async () => {
   const response = await axios.get(API);
  return response.data.data;
};