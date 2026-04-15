import React, { useEffect, useState } from "react";
import { getAllCars } from "../../services/Carservices";
import FilterSection from "../../components/user/home/FilterSection";
import CarCard from "../../components/user/home/CarCard";
import RecommendedCars from "../../components/user/home/RecommendedCars";
import CompareTable from "../../components/user/home/CompareTable";
import SearchBox from "../../components/user/home/SearchBox";
import { UserNavbar } from "./UserNavbar"; 
const  BrowseCar = () => {
  const [cars, setCars] = useState([]);
  const [compareCars, setCompareCars] = useState([]);

  const [filters, setFilters] = useState({
    brand: "",
    minPrice: "",
    maxPrice: "",
    fuel: "",
    transmission: "",
    seats: "",
    bodyType: "",
    location: "",
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getAllCars();
      setCars(data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const resetFilters = () => {
    setFilters({
      brand: "",
      minPrice: "",
      maxPrice: "",
      fuel: "",
      transmission: "",
      seats: "",
      bodyType: "",
      location: "",
    });
  };

  const filteredCars = cars.filter((car) => {
    return (
      (filters.brand === "" ||
        car.brand.toLowerCase().includes(filters.brand.toLowerCase())) &&
      (filters.minPrice === "" || car.price >= Number(filters.minPrice)) &&
      (filters.maxPrice === "" || car.price <= Number(filters.maxPrice)) &&
      (filters.fuel === "" || car.fuel === filters.fuel) &&
      (filters.transmission === "" ||
        car.transmission === filters.transmission) &&
      (filters.seats === "" || car.seats === Number(filters.seats)) &&
      (filters.bodyType === "" ||
        car.bodyType.toLowerCase().includes(filters.bodyType.toLowerCase())) &&
      (filters.location === "" ||
        car.location.toLowerCase().includes(filters.location.toLowerCase()))
    );
  });

  const getRecommendedCars = () => {
    let recommended = [...filteredCars];

    if (filters.maxPrice && Number(filters.maxPrice) <= 1000000) {
      recommended.sort((a, b) => a.price - b.price);
    } else if (filters.seats && Number(filters.seats) >= 6) {
      recommended = recommended.filter((car) => car.seats >= 6);
    } else {
      recommended.sort((a, b) => {
        const mileageA = parseFloat(a.mileage) || 0;
        const mileageB = parseFloat(b.mileage) || 0;
        return mileageB - mileageA;
      });
    }

    return recommended.slice(0, 4);
  };

  const recommendedCars = getRecommendedCars();

  const handleCompare = (car) => {
    const exists = compareCars.find((item) => item._id === car._id);

    if (exists) {
      alert("Car already added for comparison");
      return;
    }

    if (compareCars.length >= 3) {
      alert("Maximum 3 cars can be compared");
      return;
    }

    setCompareCars([...compareCars, car]);
  };

  const removeCompareCar = (id) => {
    const updatedCars = compareCars.filter((car) => car._id !== id);
    setCompareCars(updatedCars);
  };

  return (
    <>
             <UserNavbar />
    <div className="container py-4">
      <h1 className="text-center fw-bold mb-2">Car Scout Home</h1>
      <p className="text-center text-muted mb-4">
        Search cars using filters, AI recommendations, and price comparison
      </p>

      <div className="container py-4">
  <SearchBox />
</div>

      <FilterSection
        filters={filters}
        handleFilterChange={handleFilterChange}
        resetFilters={resetFilters}
      />

      <RecommendedCars recommendedCars={recommendedCars} />

      <div className="my-5">
        <h2 className="mb-4">Available Car Listings</h2>
        <div className="row">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <CarCard key={car._id} car={car} onCompare={handleCompare} />
            ))
          ) : (
            <p>No cars found with selected filters.</p>
          )}
        </div>
      </div>

      <CompareTable
        compareCars={compareCars}
        removeCompareCar={removeCompareCar}
      />
    </div>
    </>
  );
};

export default  BrowseCar;