import React from "react";

const RecommendedCars = ({ recommendedCars }) => {
  return (
    <div className="my-5">
      <h2 className="mb-4">AI Recommended Cars</h2>

      <div className="row">
        {recommendedCars.length > 0 ? (
          recommendedCars.map((car) => {
            const rawImage = car.images?.[0];
            const imagePath = Array.isArray(rawImage) ? rawImage[0] : rawImage;

            const cleanPath = imagePath?.replace(/\\/g, "/");

            const imageUrl = cleanPath
              ? `http://localhost:5000/${encodeURI(cleanPath)}`
              : "";

            return (
              <div className="col-md-3 mb-4" key={car._id}>
                <div className="card h-100 shadow-sm border-0">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={car.name}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center bg-light"
                      style={{ height: "200px" }}
                    >
                      No Image
                    </div>
                  )}

                  <div className="card-body">
                    <h5>{car.name}</h5>
                    <p className="mb-1"><strong>Brand:</strong> {car.brand}</p>
                    <p className="mb-1"><strong>Price:</strong> ₹ {car.price}</p>
                    <p className="mb-1"><strong>Fuel:</strong> {car.fuel}</p>
                    <p className="mb-1"><strong>Seats:</strong> {car.seats}</p>
                    <p className="mb-1"><strong>Mileage:</strong> {car.mileage}</p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p>No AI recommendations found.</p>
        )}
      </div>
    </div>
  );
};

export default RecommendedCars;