import React from "react";
import { useNavigate } from "react-router-dom";

export const Home = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
       
      {/* HERO SECTION */}
      <div className="bg-gray-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          🚗 Welcome to Car Scout
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Find your dream car at the best price
        </p>

        <button
          onClick={() => navigate("/user/carlist")}
          className="bg-blue-500 px-6 py-3 rounded-lg text-lg hover:bg-blue-600"
        >
          Explore Cars
        </button>
      </div>

      {/* FEATURE SECTION */}
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">🔍 Easy Search</h2>
          <p>Find cars quickly with filters & search</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">💰 Best Price</h2>
          <p>Compare prices and get best deals</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">⚡ Fast & Secure</h2>
          <p>Safe and smooth experience</p>
        </div>

      </div>

      {/* PREVIEW CAR SECTION */}
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Popular Cars 🚘
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CARD */}
          <div className="bg-white rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Toyota Fortuner</h3>
              <p className="text-gray-600">₹35,00,000</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Hyundai Creta</h3>
              <p className="text-gray-600">₹15,00,000</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow">
            <img
              src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Mahindra Thar</h3>
              <p className="text-gray-600">₹17,00,000</p>
            </div>
          </div>

        </div>
      </div>

      {/* CTA */}
      <div className="bg-blue-500 text-white text-center py-10">
        <h2 className="text-2xl font-bold mb-3">
          Ready to find your car?
        </h2>
        <button
          onClick={() => navigate("/user/carlist")}
          className="bg-white text-blue-500 px-6 py-2 rounded-lg"
        >
          Browse Cars
        </button>
      </div>

    </div>
  );
};