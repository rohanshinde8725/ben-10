import React from "react";
import Navbar from "./Navbar";

const Games = () => {
  return (
    <div className="bg-gradient-to-br from-[#04703d] to-black min-h-screen overflow-hidden">
      <Navbar />

      <div className="flex flex-col max-w-7xl mx-auto mb-15 px-5 py-0 gap-10">
        {/* Heading Section */}
        <div className="px-10">
          <h1 className="text-5xl text-center font-semibold font-['Orbitron'] text-green-600">
            Games
          </h1>
        </div>

        {/* Games Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-10">
          
          {/* Card 1 */}
          <div className="border-2 border-green-500/50 rounded-xl">
            <div className="p-5 transform hover:scale-102 transition-transform duration-300 cursor-pointer will-change-transform">
              <img
                src="images/game1.png"
                alt="Omnitrix Attack"
                className="w-full h-56 object-contain mb-5 bg-gradient-to-br from-[#1AFF6B] to-[#0B3D2E] rounded-xl"
              />
              <h2 className="text-white text-xl text-center font-['Orbitron']">
                Omnitrix Attack
              </h2>
              <p className="text-gray-300 text-center font-['Orbitron'] text-sm mt-3 tracking-wider">
                Omnitrix Attack puts you directly into Ben Tennyson&apos;s world,
                where every decision can turn the tide of battle. Players
                experience intense encounters against powerful enemies while
                switching between iconic alien forms unlocked through the
                Omnitrix. Each alien brings unique abilities, strengths, and
                combat styles, encouraging strategic thinking and quick
                reflexes. The game focuses on fast-paced action, immersive
                environments, and the thrill of mastering alien transformations
                to protect the world from incoming threats.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border-2 border-green-500/50 rounded-xl">
            <div className="p-5 transform hover:scale-102 transition-transform duration-300 cursor-pointer will-change-transform">
              <img
                src="images/game2.png"
                alt="Alien Madness"
                className="w-full h-56 object-contain mb-5 bg-gradient-to-br from-[#2DE2E6] to-[#0B6E6B] rounded-xl"
              />
              <h2 className="text-white text-xl text-center font-['Orbitron']">
                Alien Madness
              </h2>
              <p className="text-gray-300 text-center font-['Orbitron'] text-sm mt-3 tracking-wider">
                Alien Madness is a high-energy challenge that tests how well you
                can adapt under pressure. As waves of enemies grow stronger and
                more unpredictable, Ben must rely on his diverse alien arsenal
                to survive. The game emphasizes chaos, speed, and variety,
                pushing players to experiment with different alien forms to
                counter unique enemy patterns. With escalating difficulty and
                nonstop action, Alien Madness captures the raw excitement of Ben
                10&apos;s battles and keeps players engaged from start to
                finish.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border-2 border-green-500/50 rounded-xl">
            <div className="p-5 transform hover:scale-102 transition-transform duration-300 cursor-pointer will-change-transform">
              <img
                src="images/game3.png"
                alt="Hero Time"
                className="w-full h-56 object-contain mb-5 bg-gradient-to-br from-[#FFD166] to-[#F4E1C1] rounded-xl"
              />
              <h2 className="text-white text-xl text-center font-['Orbitron']">
                Hero Time
              </h2>
              <p className="text-gray-300 text-center font-['Orbitron'] text-sm mt-3 tracking-wider">
                Hero Time is all about urgency, precision, and heroic
                decision-making. Players race against the clock while
                completing challenging missions that demand both speed and
                intelligence. Whether it&apos;s rescuing allies, stopping
                villains, or navigating dangerous environments, every second
                counts. The game highlights Ben&apos;s growth as a hero,
                combining time-based objectives with thrilling gameplay moments
                that reward smart planning and fast execution. Hero Time
                delivers a true test of what it means to step into Ben
                Tennyson&apos;s shoes.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Games;
