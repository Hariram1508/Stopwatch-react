import { useState, useEffect } from "react";
import Stopwatch from "./Components/Stopwatch";
import "./index.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "Light" : "Dark"} Mode
      </button>

      <Stopwatch />
    </div>
  );
}

export default App;
