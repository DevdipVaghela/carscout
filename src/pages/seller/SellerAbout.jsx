import React from "react";
import { Car, ShieldCheck, Users, BadgeDollarSign, Eye, Target } from "lucide-react";
import { UserNavbar } from "../../components/user/UserNavbar"; 
const SellerAbout = () => {
  return (
         <>
         <UserNavbar />

    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6">About Car Scout</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Car Scout is an advanced car buying and selling platform designed to
            make the vehicle search process simple, transparent, and convenient.
            Our goal is to connect buyers and sellers in one trusted digital space.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
              alt="Car Scout"
              className="rounded-2xl shadow-xl w-full h-[380px] object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Car Scout is a smart online platform that helps users explore,
              compare, and purchase new or used cars with ease. It also allows
              sellers to list their vehicles, manage inquiries, and connect with
              potential buyers directly.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We focus on creating a seamless experience with detailed car
              listings, price comparison, financing support, virtual inspection,
              and buyer-seller communication — all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Car Scout?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <Car className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Wide Car Listings</h3>
              <p className="text-gray-600">
                Browse a large collection of new and used cars with complete
                specifications, pricing, and images.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <BadgeDollarSign className="text-green-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Price Comparison</h3>
              <p className="text-gray-600">
                Compare vehicle prices and find the best deal based on your
                budget and requirements.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <ShieldCheck className="text-purple-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Trusted Platform</h3>
              <p className="text-gray-600">
                Our platform improves transparency and trust between buyers and
                sellers for a secure experience.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <Users className="text-orange-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Buyer & Seller Connect</h3>
              <p className="text-gray-600">
                Easy communication between buyers and sellers for inquiries,
                negotiation, and finalizing deals.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <Eye className="text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Virtual Inspection</h3>
              <p className="text-gray-600">
                Users can explore car images, details, and 360° views for a
                better online inspection experience.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <Target className="text-cyan-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">User Friendly</h3>
              <p className="text-gray-600">
                Simple and responsive design that makes searching, listing, and
                comparing cars quick and easy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our mission is to transform the traditional car buying and selling
            experience into a modern digital journey. Car Scout aims to provide
            transparency, convenience, and personalization so that users can
            make confident vehicle decisions.
          </p>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Drive Your Dream With Car Scout</h2>
          <p className="text-gray-300 mb-6">
            Discover your next car with confidence. Car Scout brings buyers and
            sellers together with a smarter and easier experience.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition">
            Explore Cars
          </button>
        </div>
      </section>
    </div>
    </>
  );
};

export default SellerAbout;