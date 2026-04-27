import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-[#0f0f0f] border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          <NavLink
            to="/"
            className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-all"
          >
            Portfolio
          </NavLink>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-2xl hover:text-blue-500 transition-all"
          >
            ☰
          </button>

          <div
            className={`absolute left-0 right-0 top-16 bg-[#0f0f0f] border-b border-gray-700 md:static md:border-0 md:flex gap-8 ${
              isOpen ? "flex flex-col gap-0 p-4" : "hidden"
            }`}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-semibold transition-all py-2 md:py-0 ${
                    isActive
                      ? "text-blue-500 border-b-2 border-blue-500"
                      : "text-gray-400 hover:text-blue-500"
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              className="md:hidden px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all text-center"
              onClick={() => setIsOpen(false)}
            >
              Hire Me
            </NavLink>
          </div>

          <NavLink
            to="/contact"
            className="hidden md:block px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-all"
          >
            Hire Me
          </NavLink>  

        </div>
      </div>
    </nav>
  );
}

export default Navbar;