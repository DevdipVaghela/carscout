import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const TestDriveDetails = () => {
  const { id } = useParams(); // test drive id
  const navigate = useNavigate();

  const [testDrive, setTestDrive] = useState(null);
  

  // FETCH SINGLE TEST DRIVE
  const fetchDetails = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/testdrives/${id}`
      );
      setTestDrive(res.data.data);
    } catch (error) {
      console.error("Error fetching details:", error);
      setError(error.response?.data?.message || "Failed to load test drive details");
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  // UPDATE STATUS
  const updateStatus = async (status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/testdrives/update/${id}`,
        {
          status,
          sellerResponse: `Request ${status} by seller`,
        }
      );
      fetchDetails();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // RESCHEDULE
  const handleReschedule = async () => {
    const newDate = prompt("Enter new date (YYYY-MM-DD):");
    const newTime = prompt("Enter new time (e.g. 11:00 AM)");

    if (!newDate || !newTime) return;

    try {
      await axios.put(
        `http://localhost:5000/api/testdrives/update/${id}`,
        {
          status: "rescheduled",
          date: newDate,
          time: newTime,
          sellerResponse: "Test drive rescheduled",
        }
      );

      fetchDetails();
    } catch (error) {
      console.error(error);
    }
  };

  if (!testDrive) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-body">
          <h2 className="text-center mb-4">Test Drive Details</h2>

          <h4 className="mb-3">{testDrive.carId?.name}</h4>

          <hr />

          <p><strong>Buyer Name:</strong> {testDrive.userId?.name}</p>
          <p><strong>Buyer Email:</strong> {testDrive.userId?.email}</p>

          <p><strong>Date:</strong> {testDrive.date}</p>
          <p><strong>Time:</strong> {testDrive.time}</p>
          <p><strong>Location:</strong> {testDrive.location}</p>
          <p><strong>Contact:</strong> {testDrive.contactNumber}</p>

          <p><strong>Note:</strong> {testDrive.note || "No note"}</p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`badge ${
                testDrive.status === "approved"
                  ? "bg-success"
                  : testDrive.status === "rejected"
                  ? "bg-danger"
                  : testDrive.status === "rescheduled"
                  ? "bg-warning text-dark"
                  : testDrive.status === "completed"
                  ? "bg-primary"
                  : "bg-secondary"
              }`}
            >
              {testDrive.status}
            </span>
          </p>

          <p>
            <strong>Seller Response:</strong>{" "}
            {testDrive.sellerResponse || "No response yet"}
          </p>

          <hr />

          {/* ACTION BUTTONS */}
          <div className="d-flex flex-wrap gap-2 mt-3">
            <button
              className="btn btn-success"
              onClick={() => updateStatus("approved")}
            >
              Approve
            </button>

            <button
              className="btn btn-danger"
              onClick={() => updateStatus("rejected")}
            >
              Reject
            </button>

            <button
              className="btn btn-warning"
              onClick={handleReschedule}
            >
              Reschedule
            </button>

            <button
              className="btn btn-primary"
              onClick={() => updateStatus("completed")}
            >
              Complete
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDriveDetails;