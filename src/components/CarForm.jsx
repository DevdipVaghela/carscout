import { useState } from "react";
import { addCar } from "../services/Carservices";

import { UserNavbar } from "../components/user/UserNavbar"; 

const initialFormData = {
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
  images: [],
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
};

const CarForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const seller = JSON.parse(localStorage.getItem("user"));

 const handleChange = (e) => {
  const { name, value, type, checked, files } = e.target;

  if (type === "file") {
    setFormData((prev) => ({
      ...prev,
      [name]: files,
    }));
  } else {
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
};

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");
  setMessageType("");

  try {
    const data = new FormData();

    data.append("name", formData.name);
    data.append("brand", formData.brand);
    data.append("model", formData.model);
    data.append("year", formData.year);
    data.append("price", formData.price);
    data.append("fuel", formData.fuel);
    data.append("transmission", formData.transmission);
    data.append("kmDriven", formData.kmDriven);
    data.append("location", formData.location);
    data.append("owner", formData.owner);
    data.append("engine", formData.engine);
    data.append("mileage", formData.mileage);
    data.append("power", formData.power);
    data.append("seats", formData.seats);
    data.append("bodyType", formData.bodyType);
    data.append("color", formData.color);
    data.append("accidentHistory", formData.accidentHistory);
    data.append("insuranceValid", formData.insuranceValid);
    data.append("sellerName", formData.sellerName);
    data.append("sellerPhone", formData.sellerPhone);
    data.append("view360Url", formData.view360Url || "");
    data.append("sellerId", seller?._id);

    for (let i = 0; i < formData.images.length; i++) {
      data.append("images", formData.images[i]);
    }

    await addCar(data);

    setMessage("Car added successfully.");
    setMessageType("success");
    setFormData(initialFormData);
  } catch (error) {
    setMessage(error?.response?.data?.message || "Error adding car.");
    setMessageType("danger");
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  return (
     <>
             <UserNavbar />
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-11 col-xl-10">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="bg-dark text-white p-4 p-md-5">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div>
                  <h2 className="fw-bold mb-2">Add New Car Listing</h2>
                  <p className="mb-0 text-light opacity-75">
                    Enter complete vehicle, specification, and seller details.
                  </p>
                </div>
                <span className="badge text-bg-warning fs-6 px-3 py-2 rounded-pill">
                  Car Scout Seller 
                </span>
              </div>
            </div>

            <div className="card-body p-4 p-md-5 bg-white">
              {message && (
                <div className={`alert alert-${messageType} rounded-3`} role="alert">
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <h5 className="fw-semibold border-bottom pb-2 mb-4">Basic Information</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Car Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Brand</label>
                      <input
                        type="text"
                        className="form-control"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Model</label>
                      <input
                        type="text"
                        className="form-control"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label">Year</label>
                      <input
                        type="number"
                        className="form-control"
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label">Price</label>
                      <input
                        type="number"
                        className="form-control"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Fuel Type</label>
                      <select
                        className="form-select"
                        name="fuel"
                        value={formData.fuel}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select fuel</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                        <option value="CNG">CNG</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Transmission</label>
                      <select
                        className="form-select"
                        name="transmission"
                        value={formData.transmission}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select transmission</option>
                        <option value="Manual">Manual</option>
                        <option value="Automatic">Automatic</option>
                        <option value="CVT">CVT</option>
                        <option value="DCT">DCT</option>
                      </select>
                    </div>
<div className="col-md-4">
  <label className="form-label">KM Driven</label>
  <input
    type="number"
    className="form-control"
    name="kmDriven"
    value={formData.kmDriven}
    onChange={handleChange}
    required
  />
</div>
                    <div className="col-md-6">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Owner</label>
                      <select
                        className="form-select"
                        name="owner"
                        value={formData.owner}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select owner</option>
                        <option value="1st">1st Owner</option>
                        <option value="2nd">2nd Owner</option>
                        <option value="3rd">3rd Owner</option>
                        <option value="4th">4th Owner</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="fw-semibold border-bottom pb-2 mb-4">Media & Specifications</h5>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label"> Car Image </label>
                     <input
                        type="file"
                        className="form-control"
                        name="images"
                        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                        multiple
                        onChange={handleChange}
                      />
                            <div className="form-text">Only JPG, JPEG, and PNG files are allowed.</div>
                    </div>
                    <div className="col-md-12">
  <label className="form-label fw-semibold">360° View URL</label>
  <div className="input-group">
    <span className="input-group-text">🔗</span>
    <input
      type="url"
      className="form-control"
      name="view360Url"
      value={formData.view360Url}
      onChange={handleChange}
      placeholder="Paste 360 degree car view link"
    />
  </div>
  </div>
                    
                    <div className="col-md-4">
                      <label className="form-label">Engine</label>
                      <input
                        type="text"
                        className="form-control"
                        name="engine"
                        value={formData.engine}
                        onChange={handleChange}
                        placeholder=""
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Mileage</label>
                      <input
                        type="text"
                        className="form-control"
                        name="mileage"
                        value={formData.mileage}
                        onChange={handleChange}
                        placeholder=""
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Power</label>
                      <input
                        type="text"
                        className="form-control"
                        name="power"
                        value={formData.power}
                        onChange={handleChange}
                        placeholder=""
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Seats</label>
                      <input
                        type="number"
                        className="form-control"
                        name="seats"
                        value={formData.seats}
                        onChange={handleChange}
                        placeholder=""
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Body Type</label>
                      <select
                        className="form-select"
                        name="bodyType"
                        value={formData.bodyType}
                        onChange={handleChange}
                      > 
                        <option value="">Select body type</option>
                        <option value="SUV">SUV</option>
                        <option value="Sedan">Sedan</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="MUV">MUV</option>
                        <option value="Coupe">Coupe</option>
                        <option value="EV">EV</option>
                      </select>
                    </div>
                     
                    <div className="col-md-4">
                      <label className="form-label">Color</label>
                      <input
                        type="text"
                        className="form-control"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        placeholder=""
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="fw-semibold border-bottom pb-2 mb-4">Vehicle Condition</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-check form-switch p-0 d-flex align-items-center justify-content-between border rounded-3 px-3 py-3">
                        <label className="form-check-label fw-medium" htmlFor="accidentHistory">
                          Accident History
                        </label>
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          id="accidentHistory"
                          name="accidentHistory"
                          checked={formData.accidentHistory}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-check form-switch p-0 d-flex align-items-center justify-content-between border rounded-3 px-3 py-3">
                        <label className="form-check-label fw-medium" htmlFor="insuranceValid">
                          Insurance Valid
                        </label>
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          id="insuranceValid"
                          name="insuranceValid"
                          checked={formData.insuranceValid}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="fw-semibold border-bottom pb-2 mb-4">Seller Details</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Seller Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="sellerName"
                        value={formData.sellerName}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Seller Phone</label>
                      <input
                        type="text"
                        className="form-control"
                        name="sellerPhone"
                        value={formData.sellerPhone}
                        onChange={handleChange}
                        placeholder=""
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-column flex-md-row gap-3 justify-content-end">
                  <button
  type="button"
  className="btn btn-success px-4"
  onClick={() => {
    setFormData(initialFormData);
    setMessage("");
    setMessageType("");
  }}
>
  Reset
</button>

                 <button type="submit" className="btn btn-primary px-4" disabled={loading}>
  {loading ? "Saving..." : "Add Car"}
</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CarForm;