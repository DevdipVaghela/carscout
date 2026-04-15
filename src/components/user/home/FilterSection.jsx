import React from "react";

const FilterSection = ({ filters, handleFilterChange, resetFilters }) => {
  return (
    <div className="card shadow-sm border-0 p-4 mb-4">
      <h3 className="mb-3">Search Cars with Filters</h3>

      <div className="row g-3">
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            name="brand"
            placeholder="Search by Brand"
            value={filters.brand}
            onChange={handleFilterChange}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            name="minPrice"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={handleFilterChange}
          />
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            name="maxPrice"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={handleFilterChange}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            name="fuel"
            value={filters.fuel}
            onChange={handleFilterChange}
          >
            <option value="">Select Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            name="transmission"
            value={filters.transmission}
            onChange={handleFilterChange}
          >
            <option value="">Select Transmission</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            name="seats"
            value={filters.seats}
            onChange={handleFilterChange}
          >
            <option value="">Select Seats</option>
            <option value="2">2</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            name="bodyType"
            placeholder="Body Type"
            value={filters.bodyType}
            onChange={handleFilterChange}
          />
        </div>

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleFilterChange}
          />
        </div>
      </div>

      <div className="mt-3">
        <button className="btn btn-secondary" onClick={resetFilters}>
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSection;