import React from "react";

const CarCard = ({ car, onCompare }) => {
  const rawImage = car.images?.[0];
  const imagePath = Array.isArray(rawImage) ? rawImage[0] : rawImage;

  const cleanPath = imagePath?.replace(/\\/g, "/");

  const imageUrl = cleanPath
    ? `http://localhost:5000/${encodeURI(cleanPath)}`
    : "";

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={car.name}
            className="card-img-top"
            style={{ height: "240px", objectFit: "cover" }}
          />
        ) : (
          <div
            className="d-flex align-items-center justify-content-center bg-light"
            style={{ height: "240px" }}
          >
            No Image
          </div>
        )}

        <div className="card-body">
          <h3 className="fw-bold">{car.name}</h3>
          <p><strong>Brand:</strong> {car.brand}</p>
          <p><strong>Model:</strong> {car.model}</p>
          <p><strong>Year:</strong> {car.year}</p>
          <p><strong>Price:</strong> ₹ {car.price}</p>
          <p><strong>Fuel:</strong> {car.fuel}</p>
          <p><strong>Transmission:</strong> {car.transmission}</p>
          <p><strong>KM Driven:</strong> {car.kmDriven}</p>
          <p><strong>Location:</strong> {car.location}</p>
          <p><strong>Owner:</strong> {car.owner}</p>
          <p><strong>Seller Name:</strong> {car.sellerName}</p>
          <p><strong>Seller Phone:</strong> {car.sellerPhone}</p>

          <button
            className="btn btn-primary w-100"
            onClick={() => onCompare(car)}
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;