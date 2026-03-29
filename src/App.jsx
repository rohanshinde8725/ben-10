import "./App.css";
import Hero from "./components/Hero";
import Slider from "./components/Slider";
import About from "./components/About";
import Games from "./components/Games"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Episode from "./components/Episode";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/alien" element={<Slider />} />
        <Route path="/episodes" element={<Episode />} />
        <Route path="/games" element={<Games />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
