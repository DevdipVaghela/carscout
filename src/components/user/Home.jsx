import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MakeOfferModal from "../../pages/MakeOfferModal";

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected360Car, setSelected360Car] = useState(null);
const [selectedCar, setSelectedCar] = useState(null);

  const navigate = useNavigate();

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get("http://localhost:5000/api/cars");
      setCars(res.data.data);
    } catch (err) {
      console.log("Fetch Error:", err);
      setError("Car data fetch karva ma error aavyo");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (loading) {
    return (
      <div className="container py-5">
        <h3 className="text-center">Loading cars...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <h3 className="text-center text-danger">{error}</h3>
      </div>
    );
  }

  return (
    <>
      <div className="container py-5">
        <div className="mb-4 text-center">
          <h1 className="fw-bold">Car Scout Home</h1>
          <p className="text-muted">Available Car Listings</p>
        </div>

        <div className="row g-4">
          {cars.length > 0 ? (
            cars.map((car) => {
              const rawImage =
                car.images && car.images.length > 0 ? car.images[0] : null;

              const firstImage =
                Array.isArray(rawImage) ? rawImage[0] : rawImage;

              const imageUrl =
                typeof firstImage === "string"
                  ? `http://localhost:5000/${firstImage.replace(/\\/g, "/")}`
                  : "";

              return (
                <div className="col-md-6 col-lg-4" key={car._id}>
                  <div className="card h-100 shadow border-0 rounded-4 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={car.name}
                      className="card-img-top"
                      style={{ height: "220px", objectFit: "cover" }}
                    />

                    <div className="card-body">
                      <h4 className="fw-bold mb-3">{car.name}</h4>

                      <p className="mb-1"><strong>Brand:</strong> {car.brand}</p>
                      <p className="mb-1"><strong>Model:</strong> {car.model}</p>
                      <p className="mb-1"><strong>Year:</strong> {car.year}</p>
                      <p className="mb-1"><strong>Price:</strong> ₹ {car.price}</p>
                      <p className="mb-1"><strong>Fuel:</strong> {car.fuel}</p>
                      {/* <p className="mb-1"><strong>Transmission:</strong> {car.transmission}</p>
                      <p className="mb-1"><strong>KM Driven:</strong> {car.kmDriven}</p>
                      <p className="mb-1"><strong>Location:</strong> {car.location}</p>
                      <p className="mb-1"><strong>Owner:</strong> {car.owner}</p>
                      <p className="mb-1"><strong>Seller Name:</strong> {car.sellerName}</p>
                      <p className="mb-3"><strong>Seller Phone:</strong> {car.sellerPhone}</p> */}

                      {car.view360Url && (
                        <button
                          className="btn btn-dark w-100"
                          onClick={() => setSelected360Car(car)}
                        >
                          View 360°
                        </button>
                      )}

                      <button
                        className="btn btn-primary w-100 mt-2"
                        onClick={() => navigate(`/car-details/${car._id}`)}
                      >
                        View Details
                      </button>
                      
                     <div className="mt-2">
  {!car.status || car.status === "available" ? (
    <button
      className="btn btn-success w-100"
      onClick={() => setSelectedCar(car)}
    >
      Make Offer
    </button>
  ) : car.status === "reserved" ? (
    <button className="btn btn-warning w-100" disabled>
      Reserved
    </button>
  ) : (
    <button className="btn btn-secondary w-100" disabled>
      Sold
    </button>
  )}
</div>
                    </div>
                  </div>
              
                </div>
              );
            })
          ) : (
            <div className="col-12">
              <h4 className="text-center text-muted">No cars found</h4>
            </div>
          )}
        </div>
      </div>

      {selected360Car && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{
            backgroundColor: "rgba(0,0,0,0.75)",
            zIndex: 1050,
          }}
        >
          <div
            className="position-relative bg-white rounded-4 shadow"
            style={{
              width: "92%",
              maxWidth: "1200px",
              height: "85vh",
              margin: "30px auto",
              overflow: "hidden",
            }}
          >
            <div className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom">
              <h4 className="mb-0">{selected360Car.name} - 360 View</h4>
              <button
                className="btn btn-danger"
                onClick={() => setSelected360Car(null)}
              >
                Close
              </button>
            </div>

            <iframe
              src={selected360Car.view360Url}
              title="360 Large View"
              width="100%"
              height="100%"
              style={{
                border: "none",
                height: "calc(85vh - 70px)",
              }}
            />
          </div>
        </div>
      )}
      {selectedCar && (
        <MakeOfferModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
        />
      )}
    </>
  );
};

export default Home;