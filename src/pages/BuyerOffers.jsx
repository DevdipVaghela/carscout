import React, { useEffect, useState } from "react";
import axios from "axios";
import OfferChat from "./OfferChat";

const BuyerOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/offers/buyer/${user._id}`
      );
      setOffers(res.data.data);
    } catch (error) {
      console.error(error);
      alert("Buyer offers fetch karva ma error aavyo");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchOffers();
    }
  }, []);

  if (loading) {
    return (
      <div className="container py-5">
        <h3 className="text-center">Loading your offers...</h3>
      </div>
    );
  }

  return (
    <>
      <div className="container py-5">
        <div className="text-center mb-4">
          <h1 className="fw-bold">My Offers</h1>
          <p className="text-muted">Your sent offers and negotiation history</p>
        </div>

        <div className="row g-4">
          {offers.map((offer) => {
            const rawImage =
              offer.carId?.images && offer.carId.images.length > 0
                ? offer.carId.images[0]
                : null;

            const firstImage = Array.isArray(rawImage) ? rawImage[0] : rawImage;

            const imageUrl =
              typeof firstImage === "string"
                ? `http://localhost:5000/${firstImage.replace(/\\/g, "/")}`
                : "";

            return (
              <div className="col-md-6" key={offer._id}>
                <div className="card shadow border-0 rounded-4 overflow-hidden h-100">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={offer.carId?.name}
                      className="card-img-top"
                      style={{ height: "220px", objectFit: "cover" }}
                    />
                  )}

                  <div className="card-body">
                    <h4 className="fw-bold">{offer.carId?.name}</h4>
                    <p><strong>Your Initial Offer:</strong> ₹ {offer.offerPrice}</p>
                    <p><strong>Status:</strong> {offer.status}</p>
                    <p><strong>Car Status:</strong> {offer.carId?.status}</p>
                    <p><strong>Seller:</strong> {offer.sellerId?.name}</p>
                    <p><strong>Email:</strong> {offer.sellerId?.email}</p>

                    <button
                      className="btn btn-primary w-100 mt-2"
                      onClick={() => setSelectedOffer(offer)}
                    >
                      Open Chat
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedOffer && (
        <OfferChat
          offer={selectedOffer}
          onClose={() => setSelectedOffer(null)}
          refreshOffers={fetchOffers}
        />
      )}
    </>
  );
};

export default BuyerOffers;