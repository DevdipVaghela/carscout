import React from "react";

const CompareTable = ({ compareCars, removeCompareCar }) => {
  return (
    <div className="my-5">
      <h2 className="mb-4">Price Comparison</h2>

      {compareCars.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>Feature</th>
                {compareCars.map((car) => (
                  <th key={car._id}>
                    {car.name}
                    <div className="mt-2">
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeCompareCar(car._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brand</td>
                {compareCars.map((car) => <td key={car._id}>{car.brand}</td>)}
              </tr>
              <tr>
                <td>Model</td>
                {compareCars.map((car) => <td key={car._id}>{car.model}</td>)}
              </tr>
              <tr>
                <td>Price</td>
                {compareCars.map((car) => <td key={car._id}>₹ {car.price}</td>)}
              </tr>
              <tr>
                <td>Fuel</td>
                {compareCars.map((car) => <td key={car._id}>{car.fuel}</td>)}
              </tr>
              <tr>
                <td>Transmission</td>
                {compareCars.map((car) => (
                  <td key={car._id}>{car.transmission}</td>
                ))}
              </tr>
              <tr>
                <td>KM Driven</td>
                {compareCars.map((car) => <td key={car._id}>{car.kmDriven}</td>)}
              </tr>
              <tr>
                <td>Seats</td>
                {compareCars.map((car) => <td key={car._id}>{car.seats}</td>)}
              </tr>
              <tr>
                <td>Mileage</td>
                {compareCars.map((car) => <td key={car._id}>{car.mileage}</td>)}
              </tr>
              <tr>
                <td>Body Type</td>
                {compareCars.map((car) => <td key={car._id}>{car.bodyType}</td>)}
              </tr>
              <tr>
                <td>Location</td>
                {compareCars.map((car) => <td key={car._id}>{car.location}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p>No cars selected for comparison.</p>
      )}
    </div>
  );
};

export default CompareTable;