import { BrowserRouter, Routes, Route } from "react-router-dom";
import Game from "./pages/Game";
import Home from "./pages/Home";
import { useState,useEffect } from "react";
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
  document.body.className = darkMode ? "dark-theme" : "light-theme";
}, [darkMode]);

  return (
    <div className={darkMode ? "dark-theme" : "light-theme"}>
      <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
        Theme
      </button>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:difficulty" element={<Game />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;