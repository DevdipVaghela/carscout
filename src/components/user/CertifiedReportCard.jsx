import React from "react";

const CertifiedReportCard = ({ report }) => {
  if (!report) {
    return (
      <div className="card shadow-sm border-0 rounded-4 mt-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">Certified Inspection Report</h4>
          <p className="text-muted mb-0">No certified inspection report available for this car.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0 rounded-4 mt-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Certified Inspection Report</h4>
          <span className="badge bg-success fs-6">Certified</span>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <p><strong>Inspector Name:</strong> {report.inspectorName}</p>
            <p><strong>Inspection Date:</strong> {new Date(report.inspectionDate).toLocaleDateString()}</p>
            <p><strong>Status:</strong> {report.status}</p>
          </div>
          <div className="col-md-6">
            <p><strong>Overall Rating:</strong> {report.overallRating}/5</p>
            <p><strong>Odometer Verified:</strong> {report.odometerVerified ? "Yes" : "No"}</p>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <p><strong>Engine Condition:</strong> {report.engineCondition || "N/A"}</p>
            <p><strong>Brake Condition:</strong> {report.brakeCondition || "N/A"}</p>
            <p><strong>Tyre Condition:</strong> {report.tyreCondition || "N/A"}</p>
            <p><strong>Battery Status:</strong> {report.batteryStatus || "N/A"}</p>
          </div>

          <div className="col-md-6">
            <p><strong>Accident History:</strong> {report.accidentHistory || "N/A"}</p>
            <p><strong>Service History:</strong> {report.serviceHistory || "N/A"}</p>
            <p><strong>Comments:</strong> {report.comments || "N/A"}</p>
          </div>
        </div>

        {report.reportPdf && (
          <div className="mt-3">
            <a
              href={report.reportPdf}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              View Full Report PDF
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertifiedReportCard;