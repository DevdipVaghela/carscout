import React, { useEffect, useState } from "react";
import axios from "axios";
import { UserNavbar } from "./UserNavbar";
const MyTestDrives = () => {
  const [testDrives, setTestDrives] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchMyTestDrives = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/testdrives/user/${user._id}`
      );
      setTestDrives(res.data.data);
    } catch (error) {
      console.error("Error fetching my test drives:", error);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchMyTestDrives();
    }
  }, [user?._id]);

  return (
    <>
          <UserNavbar />
    <div className="container mt-4">
      <h2 className="text-center mb-4">My Test Drives</h2>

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

                  <p><strong>Seller Name:</strong> {item.sellerId?.name}</p>
                  <p><strong>Seller Email:</strong> {item.sellerId?.email}</p>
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

                  <p>
                    <strong>Seller Response:</strong>{" "}
                    {item.sellerResponse || "No response yet"}
                  </p>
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
    </>
  );
};

export default MyTestDrives;