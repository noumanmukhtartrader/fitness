"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  // Banner images (replace with your own)
  const banners = [
    "/banner.jpg",
    "/banner2.jpg",
    "/banner3.jpg",
    "/banner4.jpg",
  ];

  const [currentBanner, setCurrentBanner] = useState(0);

  // Automatically switch banner every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div>
      <Navbar />

      {/* Hero Section with Rotating Banners */}
      <div className="text-center relative">
        <img
          src={banners[currentBanner]}
          alt="PowerGym Banner"
          className="w-full h-72 object-cover rounded-lg shadow-lg mt-6 transition-all duration-700 ease-in-out"
        />
        <h2 className="mt-6 text-4xl font-bold text-red-700 animate-glow-rotate">
  Welcome to PowerGym
</h2>
        <p className="text-gray-600 mt-3">
          Unleash your potential — fitness, strength, and endurance start here!
        </p>
      </div>

      {/* Services Section */}
      <div className="mt-10 p-10 text-center">
        <h3 className="text-3xl font-bold text-red-800">Our Programs</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/weight.jpg"
              alt="Weight Training"
              className="w-full h-72 object-cover rounded-lg shadow-lg mt-6"
            />
            <h4 className="font-bold text-xl mt-4">Weight Training</h4>
            <p className="text-gray-600 mt-2">
              Build muscle and improve strength.
            </p>
          </div>

          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/cardio.jpg"
              alt="Cardio"
              className="w-full h-72 object-cover rounded-lg shadow-lg mt-6"
            />
            <h4 className="font-bold text-xl mt-4">Cardio Fitness</h4>
            <p className="text-gray-600 mt-2">
              Improve stamina and heart health.
            </p>
          </div>

          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/yoga.jpg"
              alt="Yoga"
              className="w-full h-72 object-cover rounded-lg shadow-lg mt-6"
            />
            <h4 className="font-bold text-xl mt-4">Yoga & Flexibility</h4>
            <p className="text-gray-600 mt-2">
              Balance your mind, body, and soul.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
