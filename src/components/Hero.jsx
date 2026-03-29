import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

const Hero = () => {
  const aliens = [
    "/images/alien1.png",
    "/images/alien2.png",
    "/images/alien3.png",
    "/images/alien4.png",
    "/images/alien5.png",
    "/images/alien6.png",
  ];

  const repeatedAliens = [...aliens, ...aliens,];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-[#04703d] to-black">
      <Navbar />

      {/* Alien Slider */}
      <motion.div
        className="flex gap-12 mt-16 px-10 cursor-grab sm:mt-6"
        drag="x"
        dragConstraints={{ left: -3000, right: 0 }}
        whileTap={{ cursor: "grabbing" }}
      >
        {repeatedAliens.map((src, i) => (
          <motion.div
            key={i}
            className="min-w-[300px] h-[400px] sm:min-w-[260px] sm:h-[360px] xs:min-w-[220px] xs:h-[300px] flex items-center justify-center"
          >
            <img
              src={src}
              alt={`Alien ${i + 1}`}
              className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Hero;