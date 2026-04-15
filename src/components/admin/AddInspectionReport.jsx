import React, { useState, useEffect } from "react";
import axios from "axios";

const AddInspectionReport = () => {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState({
    carId: "",
    inspectorName: "",
    inspectionDate: "",
    status: "Completed",
    overallRating: "",
    engineCondition: "",
    brakeCondition: "",
    tyreCondition: "",
    batteryStatus: "",
    accidentHistory: "",
    odometerVerified: false,
    serviceHistory: "",
    comments: "",
    reportPdf: "",
  });

  // 🔹 Fetch all cars
  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cars");
      setCars(res.data.data); // adjust if needed
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/inspection-reports",
        formData
      );

      alert("✅ Inspection Report Added Successfully");

      // Reset form
      setFormData({
        carId: "",
        inspectorName: "",
        inspectionDate: "",
        status: "Completed",
        overallRating: "",
        engineCondition: "",
        brakeCondition: "",
        tyreCondition: "",
        batteryStatus: "",
        accidentHistory: "",
        odometerVerified: false,
        serviceHistory: "",
        comments: "",
        reportPdf: "",
      });

    } catch (error) {
      console.error(error);
      alert("❌ Failed to add report");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-3">Add Inspection Report</h3>

        <form onSubmit={handleSubmit}>

          {/* Select Car */}
          <div className="mb-3">
            <label className="form-label">Select Car</label>
            <select
              name="carId"
              className="form-control"
              value={formData.carId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Car --</option>
              {cars.map((car) => (
                <option key={car._id} value={car._id}>
                  {car.brand} {car.model} ({car.year})
                </option>
              ))}
            </select>
          </div>

          {/* Inspector */}
          <div className="mb-3">
            <label className="form-label">Inspector Name</label>
            <input
              type="text"
              name="inspectorName"
              className="form-control"
              value={formData.inspectorName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Date */}
          <div className="mb-3">
            <label className="form-label">Inspection Date</label>
            <input
              type="date"
              name="inspectionDate"
              className="form-control"
              value={formData.inspectionDate}
              onChange={handleChange}
              required
            />
          </div>

          {/* Rating */}
          <div className="mb-3">
            <label className="form-label">Overall Rating</label>
            <input
              type="number"
              name="overallRating"
              className="form-control"
              value={formData.overallRating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
              required
            />
          </div>

          {/* Conditions */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Engine Condition</label>
              <input
                type="text"
                name="engineCondition"
                className="form-control"
                value={formData.engineCondition}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Brake Condition</label>
              <input
                type="text"
                name="brakeCondition"
                className="form-control"
                value={formData.brakeCondition}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Tyre Condition</label>
              <input
                type="text"
                name="tyreCondition"
                className="form-control"
                value={formData.tyreCondition}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Battery Status</label>
              <input
                type="text"
                name="batteryStatus"
                className="form-control"
                value={formData.batteryStatus}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Other Fields */}
          <div className="mb-3">
            <label>Accident History</label>
            <input
              type="text"
              name="accidentHistory"
              className="form-control"
              value={formData.accidentHistory}
              onChange={handleChange}
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              name="odometerVerified"
              className="form-check-input"
              checked={formData.odometerVerified}
              onChange={handleChange}
            />
            <label className="form-check-label">Odometer Verified</label>
          </div>

          <div className="mb-3">
            <label>Service History</label>
            <input
              type="text"
              name="serviceHistory"
              className="form-control"
              value={formData.serviceHistory}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Comments</label>
            <textarea
              name="comments"
              className="form-control"
              value={formData.comments}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="mb-3">
            <label>Report PDF URL</label>
            <input
              type="text"
              name="reportPdf"
              className="form-control"
              value={formData.reportPdf}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-success">
            Add Report
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddInspectionReport;