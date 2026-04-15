import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const SellerMyCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchSellerCars = async () => {
    try {
      if (!user?._id) {
        alert("Seller not logged in");
        return;
      }

      const res = await axios.get(`http://localhost:5000/api/cars/seller/${user._id}`);
      setCars(res.data.data || []);
    } catch (error) {
      console.log("Error fetching seller cars:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerCars();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this car?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/cars/delete/${id}`);
      alert("Car deleted successfully");
      fetchSellerCars();
    } catch (error) {
      console.log("Delete error:", error);
      alert("Error deleting car");
    }
  };

  const handleEdit = (id) => {
    navigate(`/seller/editcar/${id}`);
  };

  if (loading) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">My Cars</h2>

      {cars.length === 0 ? (
        <h4 className="text-center text-muted">No cars added yet</h4>
      ) : (
        <div className="row">
          {cars.map((car) => (
            <div className="col-md-4 mb-4" key={car._id}>
              <div className="card shadow h-100">
                <img
                  src={
                    car.images && car.images.length > 0
                      ? `http://localhost:5000/${car.images[0].replace(/\\/g, "/")}`
                      : "https://via.placeholder.com/300x200?text=No+Image"
                  }
                  className="card-img-top"
                  alt={car.name}
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5 className="card-title">{car.name}</h5>
                  <p className="mb-1"><strong>Brand:</strong> {car.brand}</p>
                  <p className="mb-1"><strong>Model:</strong> {car.model}</p>
                  <p className="mb-1"><strong>Year:</strong> {car.year}</p>
                  <p className="mb-1"><strong>Price:</strong> ₹ {car.price}</p>
                  <p className="mb-1"><strong>Fuel:</strong> {car.fuel}</p>
                  <p className="mb-1"><strong>Location:</strong> {car.location}</p>
                </div>

                <div className="card-footer d-flex justify-content-between">
                  <button
                    className="btn btn-warning"
                    onClick={() => handleEdit(car._id)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(car._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};