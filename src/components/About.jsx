import React from "react";
import Navbar from "./Navbar";

const About = () => {
  return (
    <div className="bg-gradient-to-br from-[#04703d] to-black min-h-screen">
      <Navbar />

      <div className="flex flex-col md:flex-row items-start max-w-7xl mx-auto px-5 py-0 gap-10">
        {/* Text Section */}
        <div className="flex-1 md:flex-2 p-10 rounded-lg">
          <h1 className="text-5xl font-semibold font-['Orbitron'] text-green-600">
            About Us
          </h1 >
          <p className="text-lg text-white leading-loose tracking-[2px]
          mt-5 font-['Orbitron']">
            Welcome to the ultimate Ben 10 fan site! Here, we celebrate the adventures
            of Ben Tennyson and his incredible alien transformations. Our mission is
            to provide the most comprehensive resource for all things Ben 10, including
            detailed information about the aliens, episodes, and games that make this
            series so exciting.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-1 md:flex-1 p-10 pt-0 rounded-lg flex justify-center">
          <img
            className="w-full sm:w-3/4 md:w-full max-w-sm object-contain"
            src="images/ben-10.jpg"
            alt="Ben 10"
          />
        </div>
      </div>
    </div>
  );
};

export default About;