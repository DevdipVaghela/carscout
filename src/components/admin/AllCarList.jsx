import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const AllCarList = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/cars/all");
      setCars(res.data.data || []);
    } catch (error) {
      console.error("Error fetching cars:", error);
      alert(error.response?.data?.message || "Failed to fetch cars");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleDeleteCar = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name}?`
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/cars/${id}`);
      alert("Car deleted successfully");
      fetchCars();
    } catch (error) {
      console.error("Error deleting car:", error);
      alert(error.response?.data?.message || "Failed to delete car");
    }
  };

  const filteredCars = useMemo(() => {
    const query = search.toLowerCase().trim();

    return cars.filter((car) => {
      const name = car.name?.toLowerCase() || "";
      const brand = car.brand?.toLowerCase() || "";
      const model = car.model?.toLowerCase() || "";
      const fuel = car.fuel?.toLowerCase() || "";

      return (
        name.includes(query) ||
        brand.includes(query) ||
        model.includes(query) ||
        fuel.includes(query)
      );
    });
  }, [cars, search]);

  return (
    <div className="container-fluid py-4">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div>
                  <h2 className="mb-1 fw-bold">All Cars</h2>
                  <p className="text-muted mb-0">
                    View and manage all listed cars
                  </p>
                </div>

                <div style={{ maxWidth: "320px", width: "100%" }}>
                  <input
                    type="text"
                    className="form-control form-control-lg rounded-3"
                    placeholder="Search by name, brand, model..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 text-center h-100">
            <div className="card-body p-4">
              <h6 className="text-muted">Total Cars</h6>
              <h2 className="fw-bold mb-0">{cars.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 text-center h-100">
            <div className="card-body p-4">
              <h6 className="text-muted">Petrol Cars</h6>
              <h2 className="fw-bold text-danger mb-0">
                {cars.filter((c) => c.fuel?.toLowerCase() === "petrol").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 text-center h-100">
            <div className="card-body p-4">
              <h6 className="text-muted">Diesel Cars</h6>
              <h2 className="fw-bold text-secondary mb-0">
                {cars.filter((c) => c.fuel?.toLowerCase() === "diesel").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 rounded-4 text-center h-100">
            <div className="card-body p-4">
              <h6 className="text-muted">Filtered Results</h6>
              <h2 className="fw-bold text-primary mb-0">{filteredCars.length}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow border-0 rounded-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Cars List</h4>
            <span className="badge bg-dark fs-6">
              {filteredCars.length} records
            </span>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status"></div>
              <p className="mb-0">Loading cars...</p>
            </div>
          ) : filteredCars.length === 0 ? (
            <div className="text-center py-5">
              <h5 className="fw-semibold">No cars found</h5>
              <p className="text-muted mb-0">
                Try searching with a different keyword
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Model</th>
                    <th>Price</th>
                    <th>Fuel</th>
                    <th>Year</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCars.map((car, index) => (
                    <tr key={car._id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{car.name}</td>
                      <td>{car.brand}</td>
                      <td>{car.model}</td>
                      <td>₹ {car.price}</td>
                      <td>
                        <span className="badge bg-info text-dark px-3 py-2">
                          {car.fuel || "N/A"}
                        </span>
                      </td>
                      <td>{car.year || "N/A"}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-danger btn-sm rounded-3 px-3"
                          onClick={() =>
                            handleDeleteCar(car._id, car.name || "this car")
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllCarList;