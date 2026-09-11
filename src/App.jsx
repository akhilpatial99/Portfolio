import { useEffect, useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import theme from "./Pages/theme/Theme.js";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={darkMode ? "dark" : ""}>
        <div
          className={`min-h-screen ${theme.bgPage} ${theme.textPrimary} ${theme.transition}`}
        >
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* Home */}
          <section id="home">
            <Home />
          </section>

          {/* About */}
          <section id="about">
            <About />
          </section>

          {/* Projects */}
          <section id="projects">
            <Projects />
          </section>

          {/* Contact */}
          <section id="contact">
            <Contact />
          </section>

          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;