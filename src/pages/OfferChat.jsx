import React, { useEffect, useState } from "react";
import axios from "axios";

const OfferChat = ({ offer, onClose, refreshOffers }) => {
  const [messages, setMessages] = useState([]);
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const buyerId = offer?.buyerId?._id || offer?.buyerId;
  const sellerId = offer?.sellerId?._id || offer?.sellerId;

  const isBuyer = String(user?._id) === String(buyerId);
  const senderRole = isBuyer ? "buyer" : "seller";

  const fetchMessages = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/offer-messages/${offer._id}`
      );
      setMessages(res.data.data);
    } catch (error) {
      console.error("Fetch messages error:", error);
    }
  };

  useEffect(() => {
    if (offer?._id) {
      fetchMessages();
    }
  }, [offer]);

  const sendMessage = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/offer-messages/send",
        {
          offerId: offer._id,
          senderId: user._id,
          senderRole,
          price: price ? Number(price) : null,
          message,
        }
      );

      alert(res.data.message || "Message sent successfully");
      setPrice("");
      setMessage("");
      fetchMessages();
      if (refreshOffers) refreshOffers();
    } catch (error) {
      console.error("Send message error:", error);
      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Message send karva ma error aavyo"
      );
    }
  };

  const updateStatus = async (status) => {
  try {
    console.log("Accept/Reject offerId:", offer?._id);
    console.log("Sending status:", status);

    const res = await axios.put(
      `http://localhost:5000/api/offers/update-status/${offer._id}`,
      { status }
    );

    console.log("Status update response:", res.data);

    alert(res.data.message || `Offer ${status} successfully`);
    if (refreshOffers) refreshOffers();
    onClose();
  } catch (error) {
    console.error("Status update error:", error);
    console.error("Backend response:", error.response?.data);

    alert(
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Status update ma error aavyo"
    );
  }
};

  const markAsSold = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/offers/complete/${offer._id}`
      );

      alert(res.data.message || "Deal marked as sold successfully");
      if (refreshOffers) refreshOffers();
      onClose();
    } catch (error) {
      console.error("Mark sold error:", error);
      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Mark as sold ma error aavyo"
      );
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 3000 }}
    >
      <div
        className="bg-white rounded-4 shadow p-4"
        style={{ width: "700px", maxHeight: "90vh", overflowY: "auto" }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Offer Negotiation</h4>
          <button className="btn btn-danger" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="mb-3">
          <span
            className={`badge ${
              offer.status === "accepted"
                ? "bg-success"
                : offer.status === "rejected"
                ? "bg-danger"
                : offer.status === "completed"
                ? "bg-dark"
                : "bg-warning text-dark"
            }`}
          >
            Status: {offer.status}
          </span>
        </div>

        <div className="border rounded p-3 mb-3" style={{ minHeight: "250px" }}>
          {messages.length === 0 ? (
            <p className="text-muted">No messages yet</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg._id}
                className={`mb-3 p-3 rounded ${
                  msg.senderRole === "buyer"
                    ? "bg-light border"
                    : "bg-warning-subtle border"
                }`}
              >
                <p className="mb-1">
                  <strong>{msg.senderRole === "buyer" ? "Buyer" : "Seller"}:</strong>{" "}
                  {msg.senderId?.name}
                </p>

                {msg.price && (
                  <p className="mb-1">
                    <strong>Price:</strong> ₹ {msg.price}
                  </p>
                )}

                <p className="mb-0">
                  <strong>Message:</strong> {msg.message || "No message"}
                </p>
              </div>
            ))
          )}
        </div>

        {offer.status !== "accepted" &&
          offer.status !== "rejected" &&
          offer.status !== "completed" && (
            <form onSubmit={sendMessage}>
              <div className="mb-3">
                <label className="form-label">Reply Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Reply Message</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write message"
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Reply
              </button>
            </form>
          )}

        {!isBuyer &&
          offer.status !== "accepted" &&
          offer.status !== "rejected" &&
          offer.status !== "completed" && (
            <div className="d-flex gap-2 mt-3">
              <button
                className="btn btn-success w-100"
                onClick={() => updateStatus("accepted")}
              >
                Accept Deal
              </button>

              <button
                className="btn btn-danger w-100"
                onClick={() => updateStatus("rejected")}
              >
                Reject Deal
              </button>
            </div>
          )}

        {!isBuyer && offer.status === "accepted" && (
          <div className="mt-3">
            <button className="btn btn-dark w-100" onClick={markAsSold}>
              Mark as Sold
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfferChat;