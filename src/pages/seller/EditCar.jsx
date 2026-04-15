import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    fuel: "",
    transmission: "",
    kmDriven: "",
    location: "",
    owner: "",
    view360Url: "",
    engine: "",
    mileage: "",
    power: "",
    seats: "",
    bodyType: "",
    color: "",
    accidentHistory: false,
    insuranceValid: false,
    sellerName: "",
    sellerPhone: "",
  });

  const [oldImages, setOldImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCarData();
  }, []);

  const fetchCarData = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cars/${id}`);
      const car = res.data.data;

      setFormData({
        name: car.name || "",
        brand: car.brand || "",
        model: car.model || "",
        year: car.year || "",
        price: car.price || "",
        fuel: car.fuel || "",
        transmission: car.transmission || "",
        kmDriven: car.kmDriven || "",
        location: car.location || "",
        owner: car.owner || "",
        view360Url: car.view360Url || car.view360Url || car.view360url || car.view360 || car.view360Url || "",
        engine: car.engine || "",
        mileage: car.mileage || "",
        power: car.power || "",
        seats: car.seats || "",
        bodyType: car.bodyType || "",
        color: car.color || "",
        accidentHistory: car.accidentHistory || false,
        insuranceValid: car.insuranceValid || false,
        sellerName: car.sellerName || "",
        sellerPhone: car.sellerPhone || "",
      });

      setOldImages(car.images || []);
    } catch (error) {
      console.log("Error fetching car data:", error);
      alert("Car data load nathi thayu");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    setNewImages([...e.target.files]);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const sendData = new FormData();

      Object.keys(formData).forEach((key) => {
        sendData.append(key, formData[key]);
      });

      if (newImages.length > 0) {
        newImages.forEach((image) => {
          sendData.append("images", image);
        });
      }

      await axios.put(`http://localhost:5000/api/cars/update/${id}`, sendData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Car updated successfully");
      navigate("/seller/mycars");
    } catch (error) {
      console.log("Update error:", error);
      alert("Car update ma error aavyo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-11">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-dark text-white rounded-top-4 py-3">
              <h2 className="mb-0 text-center">Edit Car Details</h2>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleUpdate}>
                <div className="row g-4">
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Car Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter car name"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Brand</label>
                    <input
                      type="text"
                      className="form-control"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="Enter brand"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Model</label>
                    <input
                      type="text"
                      className="form-control"
                      name="model"
                      value={formData.model}
                      onChange={handleChange}
                      placeholder="Enter model"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Year</label>
                    <input
                      type="number"
                      className="form-control"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      placeholder="2024"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Price</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Enter price"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Fuel Type</label>
                    <select
                      className="form-select"
                      name="fuel"
                      value={formData.fuel}
                      onChange={handleChange}
                    >
                      <option value="">Select fuel</option>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="CNG">CNG</option>
                      <option value="Electric">Electric</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Transmission</label>
                    <select
                      className="form-select"
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleChange}
                    >
                      <option value="">Select transmission</option>
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">KM Driven</label>
                    <input
                      type="number"
                      className="form-control"
                      name="kmDriven"
                      value={formData.kmDriven}
                      onChange={handleChange}
                      placeholder="Enter KM driven"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter location"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Owner</label>
                    <input
                      type="text"
                      className="form-control"
                      name="owner"
                      value={formData.owner}
                      onChange={handleChange}
                      placeholder="1st / 2nd owner"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Engine</label>
                    <input
                      type="text"
                      className="form-control"
                      name="engine"
                      value={formData.engine}
                      onChange={handleChange}
                      placeholder="Enter engine"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Mileage</label>
                    <input
                      type="text"
                      className="form-control"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleChange}
                      placeholder="Enter mileage"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Power</label>
                    <input
                      type="text"
                      className="form-control"
                      name="power"
                      value={formData.power}
                      onChange={handleChange}
                      placeholder="Enter power"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Seats</label>
                    <input
                      type="number"
                      className="form-control"
                      name="seats"
                      value={formData.seats}
                      onChange={handleChange}
                      placeholder="Enter seats"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Body Type</label>
                    <input
                      type="text"
                      className="form-control"
                      name="bodyType"
                      value={formData.bodyType}
                      onChange={handleChange}
                      placeholder="SUV / Sedan / Hatchback"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Color</label>
                    <input
                      type="text"
                      className="form-control"
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      placeholder="Enter color"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Seller Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="sellerName"
                      value={formData.sellerName}
                      onChange={handleChange}
                      placeholder="Enter seller name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Seller Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      name="sellerPhone"
                      value={formData.sellerPhone}
                      onChange={handleChange}
                      placeholder="Enter seller phone"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">360 View URL</label>
                    <input
                      type="text"
                      className="form-control"
                      name="view360Url"
                      value={formData.view360Url}
                      onChange={handleChange}
                      placeholder="Paste 360 view link"
                    />
                  </div>

                  <div className="col-md-6">
                    <div className="form-check mt-4">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="accidentHistory"
                        checked={formData.accidentHistory}
                        onChange={handleChange}
                        id="accidentHistory"
                      />
                      <label className="form-check-label fw-semibold" htmlFor="accidentHistory">
                        Accident History
                      </label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-check mt-4">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="insuranceValid"
                        checked={formData.insuranceValid}
                        onChange={handleChange}
                        id="insuranceValid"
                      />
                      <label className="form-check-label fw-semibold" htmlFor="insuranceValid">
                        Insurance Valid
                      </label>
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Current Images</label>
                    <div className="row">
                      {oldImages.length > 0 ? (
                        oldImages.map((img, index) => (
                          <div className="col-md-3 mb-3" key={index}>
                            <img
                              src={`http://localhost:5000/${img.replace(/\\/g, "/")}`}
                              alt="car"
                              className="img-fluid rounded shadow-sm border"
                              style={{ height: "180px", width: "100%", objectFit: "cover" }}
                            />
                          </div>
                        ))
                      ) : (
                        <p className="text-muted">No images available</p>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-semibold">Upload New Images</label>
                    <input
                      type="file"
                      className="form-control"
                      multiple
                      accept=".jpg,.jpeg,.png"
                      onChange={handleImageChange}
                    />
                    <small className="text-muted">
                      New images upload karso to old images replace thai jashe.
                    </small>
                  </div>
                </div>

                <div className="d-flex justify-content-center gap-3 mt-5">
                  <button
                    type="submit"
                    className="btn btn-primary px-5 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? "Updating..." : "Update Car"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary px-5 py-2 fw-semibold"
                    onClick={() => navigate("/seller/mycars")}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};