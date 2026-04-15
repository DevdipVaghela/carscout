import React, { useState } from "react";
import axios from "axios";

const MakeOfferModal = ({ car, onClose }) => {
  const [offerPrice, setOfferPrice] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/offers/create", {
        carId: car._id,
        buyerId: user._id,
        offerPrice,
        message,
      });

      alert("Offer sent successfully");
      setOfferPrice("");
      setMessage("");
      onClose();
    } catch (error) {
      console.error(error);
      alert("Offer send karva ma error aavyo");
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 2000 }}
    >
      <div className="bg-white rounded-4 shadow p-4" style={{ width: "400px" }}>
        <h4 className="fw-bold text-center mb-3">Make Offer</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Offer Price</label>
            <input
              type="number"
              className="form-control"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="btn btn-success">
              Send Offer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MakeOfferModal;