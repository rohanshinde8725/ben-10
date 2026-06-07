import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-transparent relative z-80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <img src="/images/logo.png" alt="Ben 10 Logo" className="w-30" />

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 font-['Orbitron'] text-white font-semibold">
          <Link to={"/"}><li className="cursor-pointer hover:text-green-400 transition">Home</li></Link>
          <Link to={"/alien"}><li className="cursor-pointer hover:text-green-400 transition">Aliens</li></Link>
          <Link to={"/episodes"}><li className="cursor-pointer hover:text-green-400 transition">Episodes</li></Link>
          <Link to={"/games"}><li className="cursor-pointer hover:text-green-400 transition">Games</li></Link>
          <Link to={"/about"}><li className="cursor-pointer hover:text-green-400 transition">About</li></Link>
        </ul>

        {/* Right Side */}
        <ul className="flex items-center gap-3">
          <li>
            <button className="font-['Nunito Sans'] cursor-pointer px-4 py-2 text-sm font-semibold rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition">
              Login
            </button>
          </li>
          <li>
            <button className="font-['Nunito Sans'] cursor-pointer px-4 py-2 text-sm font-semibold rounded-full border-2 border-[#00ff88] bg-[#00ff88] text-black hover:bg-transparent hover:text-[#00ff88] transition">
              Sign Up
            </button>
          </li>

          {/* Mobile Menu Icon */}
          <li className="lg:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="lg:hidden fixed top-0 right-0 h-full w-1/2 bg-black flex flex-col items-center justify-center gap-6 text-white font-['Orbitron']">
          <Link to={"/"}><li onClick={() => setMenuOpen(false)}>Home</li></Link>
          <Link to={"/alien"}><li onClick={() => setMenuOpen(false)}>Aliens</li></Link>
          <Link to={"/episodes"}><li onClick={() => setMenuOpen(false)}>Episodes</li></Link>
          <Link to={"/games"}><li onClick={() => setMenuOpen(false)}>Games</li></Link>
          <Link to={"/about"}><li onClick={() => setMenuOpen(false)}>About</li></Link>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;