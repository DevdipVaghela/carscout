import React, { useEffect, useState } from "react";
import axios from "axios";
import { UserNavbar } from "../components/user/UserNavbar";
export default function CompareCars() {
  const [cars, setCars] = useState([]);
  const [selectedCars, setSelectedCars] = useState(["", "", "", ""]);
  const [compareCars, setCompareCars] = useState([]);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cars");
      setCars(res.data.data); // important change
    } catch (error) {
      console.log("Error fetching cars:", error);
    }
  };

  const handleSelectChange = (index, value) => {
    if (value && selectedCars.includes(value)) {
      alert("Aa car pehla thi select che");
      return;
    }

    const updatedCars = [...selectedCars];
    updatedCars[index] = value;
    setSelectedCars(updatedCars);
  };

  const handleCompare = () => {
    const filteredIds = selectedCars.filter((id) => id !== "");

    if (filteredIds.length < 2) {
      alert("Please select at least 2 cars for comparison");
      return;
    }

    const selectedData = cars.filter((car) => filteredIds.includes(car._id));
    setCompareCars(selectedData);
  };

  const getCarImage = (car) => {
  const imagePath = car.images?.[0]?.[0];

  if (!imagePath) {
    return "https://via.placeholder.com/170x100?text=No+Image";
  }

  return `http://localhost:5000/${imagePath.replace(/\\/g, "/")}`;
};

  return ( 
      <>
      <UserNavbar />

   
    <div className="container py-4">
      <div className="bg-white border rounded-4 shadow-sm p-4 mb-5">
        <h2 className="fw-bold mb-4 text-center">Compare Cars</h2>

        <div className="row g-4">
          {[0, 1, 2, 3].map((index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body text-center p-4">
                  <div
                    className="rounded-circle border border-2 d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "90px",
                      height: "90px",
                      fontSize: "32px",
                      color: "#999",
                    }}
                  >
                    +
                  </div>

                  <h5 className="mb-3 text-muted">Add Car</h5>

                  <select
                    className="form-select mb-3"
                    value={selectedCars[index]}
                    onChange={(e) => handleSelectChange(index, e.target.value)}
                  >
                    <option value="">Select Brand / Model</option>
                    {cars.map((car) => (
                      <option key={car._id} value={car._id}>
                        {car.brand} {car.model}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <button
            className="btn btn-warning px-5 py-2 fw-semibold"
            onClick={handleCompare}
          >
            Compare Now
          </button>
        </div>
      </div>

      {compareCars.length > 0 && (
        <div className="bg-white border rounded-4 shadow-sm p-3 p-md-4">
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center compare-table">
              <tbody>
                <tr>
                  <th style={{ minWidth: "180px" }}>Cars</th>
                  {compareCars.map((car) => {
                    console.log(car );
                     return (
                    <td key={car._id}>
                        <div   className="d-flex justify-content-center align-items-center bg-light rounded mb-3 mx-auto"
  style={{
    width: "180px",
    height: "110px",
    padding: "10px",
  }}>
                      <img
  src={
    car.images && car.images.length > 0
      ? `http://localhost:5000/${car.images[0].replace(/^\/+/, "")}`
      : "https://via.placeholder.com/150?text=No+Image"
  }
  alt={car.name}
  className="img-fluid mb-2"
  style={{ maxHeight: "90px", objectFit: "contain" }}
/>
                      </div>
                      <h5 className="fw-semibold">
                        {car.brand} {car.model}
                      </h5>
                      <p className="text-muted mb-1">{car.name}</p>
                      <p className="mb-0 fw-bold text-dark">
                        ₹ {car.price?.toLocaleString() || "N/A"}
                      </p>
                    </td>
                     );
                     })}
                </tr>

                <tr>
                  <th>Year</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-year`}>{car.year || "N/A"}</td>
                  ))}
                </tr>

                <tr>
                  <th>Transmission</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-transmission`}>
                      {car.transmission || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Fuel</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-fuel`}>
                      {car.fuel || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Engine</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-engine`}>
                      {car.engine || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Mileage</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-mileage`}>
                      {car.mileage || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Power</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-power`}>
                      {car.power || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Seats</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-seats`}>
                      {car.seats || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Body Type</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-bodyType`}>
                      {car.bodyType || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Color</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-color`}>
                      {car.color || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>KM Driven</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-kmDriven`}>
                      {car.kmDriven || "N/A"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th>Location</th>
                  {compareCars.map((car) => (
                    <td key={`${car._id}-location`}>
                      {car.location || "N/A"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
    </>
    
  );
}