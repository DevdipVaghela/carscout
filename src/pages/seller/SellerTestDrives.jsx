import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SellerTestDrives = () => {
  const [testDrives, setTestDrives] = useState([]);
  const seller = JSON.parse(localStorage.getItem("user"));
  console.log("Logged in seller:", seller);
  console.log("Logged in seller ID:", seller?._id);

  const navigate = useNavigate();

  const fetchTestDrives = async () => {
    try {
      if (!seller || !seller._id) {
        console.log("Seller not found in localStorage");
        return;
      }

      console.log("Fetching test drives for seller:", seller._id);

      const res = await axios.get(
        `http://localhost:5000/api/testdrives/seller/${seller._id}`
      );

      console.log("Seller test drive response:", res.data);

      setTestDrives(res.data.data);
    } catch (error) {
      console.error("Error fetching test drives:", error);
    }
  };

  useEffect(() => {
    if (seller?._id) {
      fetchTestDrives();
    }
  }, [seller?._id]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/testdrives/update/${id}`, {
        status,
        sellerResponse: `Request ${status} by seller`,
      });

      fetchTestDrives();
    } catch (error) {
      console.error("Error updating test drive status:", error);
    }
  };

  const handleReschedule = async (id) => {
    const newDate = prompt("Enter new date (YYYY-MM-DD):");
    const newTime = prompt("Enter new time (e.g. 11:00 AM):");

    if (!newDate || !newTime) return;

    try {
      await axios.put(`http://localhost:5000/api/testdrives/update/${id}`, {
        status: "rescheduled",
        date: newDate,
        time: newTime,
        sellerResponse: "Test drive rescheduled by seller",
      });

      fetchTestDrives();
    } catch (error) {
      console.error("Error rescheduling test drive:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Manage Test Drives</h2>

      <div className="row">
        {testDrives.length > 0 ? (
          testDrives.map((item) => (
            <div className="col-md-6 mb-4" key={item._id}>
              <div className="card shadow h-100">
                <div className="card-body">
                  <img
  src={`http://localhost:5000/${item.carId?.images[0]}`}
  className="img-fluid mb-2"
  style={{ height: "150px", objectFit: "cover" }}
/>
                  <h4 className="card-title mb-3">{item.carId?.name}</h4>

                  

                  <p><strong>Buyer Name:</strong> {item.userId?.name}</p>
                  <p><strong>Buyer Email:</strong> {item.userId?.email}</p>
                  <p><strong>Date:</strong> {item.date}</p>
                  <p><strong>Time:</strong> {item.time}</p>
                  <p><strong>Location:</strong> {item.location}</p>
                  <p><strong>Contact:</strong> {item.contactNumber}</p>
                  <p><strong>Note:</strong> {item.note || "No note"}</p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        item.status === "approved"
                          ? "bg-success"
                          : item.status === "rejected"
                          ? "bg-danger"
                          : item.status === "rescheduled"
                          ? "bg-warning text-dark"
                          : item.status === "completed"
                          ? "bg-primary"
                          : "bg-secondary"
                      }`}
                    >
                      {item.status}
                    </span>
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <button
                      className="btn btn-info btn-sm"
                      onClick={() => navigate(`/seller/testdrive/${item._id}`)}
                    >
                      View Details
                    </button>

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateStatus(item._id, "approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(item._id, "rejected")}
                    >
                      Reject
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleReschedule(item._id)}
                    >
                      Reschedule
                    </button>

                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => updateStatus(item._id, "completed")}
                    >
                      Complete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center">
            <h5>No test drive requests found</h5>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerTestDrives;