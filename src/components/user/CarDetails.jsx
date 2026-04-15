import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import CertifiedReportCard from "./CertifiedReportCard";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [car, setCar] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCarDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cars/${id}`);
      setCar(res.data.data || res.data);
    } catch (error) {
      console.log("Car fetch error:", error);
    }
  };

  const fetchInspectionReport = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/inspection-reports/car/${id}`);
      setReport(res.data.data || res.data);
    } catch (error) {
      console.log("No inspection report found:", error);

      setReport(null);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await fetchCarDetails();
      await fetchInspectionReport();
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5">
        <h3 className="text-center">Loading car details...</h3>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container py-5">
        <h3 className="text-center text-danger">Car not found</h3>
      </div>
    );
  }

  console.log("CAR 👉", car);
console.log("REPORT 👉", car?.inspectionReport);
console.log("SEPARATE REPORT STATE 👉", report);
  const rawImage = car.images && car.images.length > 0 ? car.images[0] : null;
  const firstImage = Array.isArray(rawImage) ? rawImage[0] : rawImage;

  const imageUrl =
    typeof firstImage === "string"
      ? `http://localhost:5000/${firstImage.replace(/\\/g, "/")}`
      : "";

  return (
    <div className="container py-5">
      <button
        className="btn btn-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <div className="card shadow border-0 rounded-4 overflow-hidden">
        {imageUrl && (
          <div className="row">
  {/* LEFT IMAGE */}
  <div className="col-md-6">
    <div className="bg-light rounded-4 p-3 d-flex justify-content-center align-items-center">
      <img
        src={imageUrl}
        alt={car.name}
        className="img-fluid rounded-3"
        style={{
          maxHeight: "300px",
          objectFit: "contain",
        }}
      />
    </div>
  </div>

  {/* RIGHT DETAILS */}
  <div className="col-md-6">
    <h2 className="fw-bold">{car.name}</h2>
    <p><strong>Brand:</strong> {car.brand}</p>
    <p><strong>Price:</strong> ₹ {car.price}</p>
    <p><strong>Fuel:</strong> {car.fuel}</p>
    <p><strong>Transmission:</strong> {car.transmission}</p>

    <button
      className="btn btn-warning mt-3"
      onClick={() => navigate(`/book-test-drive/${id}`)}
    >
      Book Test Drive
    </button>
  </div>
</div>
        )}

        <div className="card-body p-4">
          <h2 className="fw-bold mb-3">{car.name}</h2>

          <div className="row">
            <div className="col-md-6">
              <p><strong>Brand:</strong> {car.brand}</p>
              <p><strong>Model:</strong> {car.model}</p>
              <p><strong>Year:</strong> {car.year}</p>
              <p><strong>Price:</strong> ₹ {car.price}</p>
              <p><strong>Fuel:</strong> {car.fuel}</p>
              <p><strong>Transmission:</strong> {car.transmission}</p>
              <p><strong>KM Driven:</strong> {car.kmDriven}</p>
              <p><strong>Location:</strong> {car.location}</p>
            </div>

            <div className="col-md-6">
              <p><strong>Owner:</strong> {car.owner}</p>
              <p><strong>Seller Name:</strong> {car.sellerName}</p>
              <p><strong>Seller Phone:</strong> {car.sellerPhone}</p>
              <p><strong>Engine:</strong> {car.engine || "N/A"}</p>
              <p><strong>Mileage:</strong> {car.mileage || "N/A"}</p>
              <p><strong>Power:</strong> {car.power || "N/A"}</p>
              <p><strong>Seats:</strong> {car.seats || "N/A"}</p>
              <p><strong>Body Type:</strong> {car.bodyType || "N/A"}</p>
              <p><strong>Color:</strong> {car.color || "N/A"}</p>
            </div>
          </div>


        </div>
      </div>

      {report ? (
  <>
    <CertifiedReportCard report={report} />

    <div className="mt-3">
      <button
        className="btn btn-success"
        onClick={() =>
          window.open(
            `http://localhost:5000/api/inspection-reports/styled-download/${report._id}`,
            "_blank"
          )
        }
      >
        📄 View / Download PDF
      </button>
    </div>
  </>
) : null}
    </div>
  );
};

export default CarDetails;