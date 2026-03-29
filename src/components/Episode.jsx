import React from "react";
import Navbar from "./Navbar";

const Episode = () => {
  return (
    <div className="bg-gradient-to-br from-[#04703d] to-black min-h-screen text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-0 flex flex-col items-center text-center gap-10">
        {/* HEADING */}
        <h1 className="text-4xl sm:text-5xl font-semibold font-['Orbitron'] text-green-600">
          Episodes
        </h1>

        {/* IMAGE BELOW HEADING */}
        <div className="flex gap-10">
          <div className="w-1/2 h-200">
            <img
              src="/images/episode.png"
              alt="Ben 10 Episodes"
              className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(34,197,94,0.45)]"
            />
          </div>

          <div className="w-1/2 h-full">
            <img
              src="/images/episode2.png"
              alt="Ben 10 Episodes"
              className="w-full h-full object-cover drop-shadow-[0_0_25px_rgba(34,197,94,0.45)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Episode;
