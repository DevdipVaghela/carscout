import React, { useState } from "react";

const SearchBox = () => {
  const [carType, setCarType] = useState("used");
  const [searchMode, setSearchMode] = useState("budget");
  const [budget, setBudget] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  return (
    <div className="py-4 d-flex justify-content-center">
      <div
        className="bg-white rounded-4 shadow p-4"
        style={{
          width: "100%",
          maxWidth: "460px",
        }}
      >
        <h1
          className="fw-bold mb-4"
          style={{ fontSize: "2.2rem", color: "#2f3440" }}
        >
          Find your right car
        </h1>

        <div className="d-flex mb-4">
          <button
            type="button"
            className={`btn flex-fill me-2 ${
              carType === "new" ? "btn-dark text-white" : "btn-outline-secondary"
            }`}
            onClick={() => setCarType("new")}
            style={{
              height: "60px",
              fontSize: "1.2rem",
              borderRadius: "14px",
              fontWeight: "600",
            }}
          >
            New Car
          </button>

          <button
            type="button"
            className={`btn flex-fill ${
              carType === "used" ? "btn-dark text-white" : "btn-outline-secondary"
            }`}
            onClick={() => setCarType("used")}
            style={{
              height: "60px",
              fontSize: "1.2rem",
              borderRadius: "14px",
              fontWeight: "600",
            }}
          >
            Used Car
          </button>
        </div>

        <div className="d-flex align-items-center gap-4 mb-4">
          <div
            className="d-flex align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setSearchMode("budget")}
          >
            <input
              type="radio"
              checked={searchMode === "budget"}
              onChange={() => setSearchMode("budget")}
              className="form-check-input me-2"
            />
            <span
              className="fw-semibold"
              style={{
                color: searchMode === "budget" ? "#ff5a2f" : "#666",
                fontSize: "1.2rem",
              }}
            >
              By Budget
            </span>
          </div>

          <div
            className="d-flex align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setSearchMode("model")}
          > 
            <input
              type="radio"
              checked={searchMode === "model"}
              onChange={() => setSearchMode("model")}
              className="form-check-input me-2"
            />
            <span
              className="fw-semibold"
              style={{
                color: searchMode === "model" ? "#ff5a2f" : "#666",
                fontSize: "1.2rem",
              }}
            >
              By Model
            </span>
          </div>
        </div>

        {searchMode === "budget" ? (
          <>
            <select
              className="form-select mb-4"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              style={{
                height: "64px",
                borderRadius: "12px",
                fontSize: "1.2rem",
                color: "#666",
              }}
            >
              <option value="">Select Budget</option>
              <option value="0-500000">Below 5 Lakh</option>
              <option value="500000-1000000">5 Lakh - 10 Lakh</option>
              <option value="1000000-2000000">10 Lakh - 20 Lakh</option>
              <option value="2000000-5000000">Above 20 Lakh</option>
            </select>

            {carType === "new" && (
              <select
                className="form-select mb-4"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                style={{
                  height: "64px",
                  borderRadius: "12px",
                  fontSize: "1.2rem",
                  color: "#666",
                }}
              >
                <option value="">Select body type</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="MUV">MUV</option>
                <option value="Coupe">Coupe</option>
                <option value="EV">EV</option>
              </select>
            )}
          </>
        ) : (
          <input
            type="text"
            className="form-control mb-4"
            placeholder="Enter car model"
            style={{
              height: "64px",
              borderRadius: "12px",
              fontSize: "1.2rem",
            }}
          />
        )}

        <button
          className="btn w-100 mb-4"
          style={{
            backgroundColor: "#ff5a2f",
            color: "#fff",
            height: "60px",
            borderRadius: "12px",
            fontSize: "1.4rem",
            fontWeight: "700",
          }}
        >
          Search
        </button>

        <div className="text-end">
          <span
            style={{
              color: "#6c757d",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Advanced Search →
          </span>
        </div>
      </div>
    </div>
  );
};

export default SearchBox;