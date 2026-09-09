import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";
import { IoClose, IoMenu } from "react-icons/io5";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-[24px] font-extrabold tracking-[-0.04em] text-white z-50"
          >
            AKHIL<span className="text-red-500">.</span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-blue-500"
                      : "text-gray-400 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">

            {/* Download */}
            <a
              href="/Akhil_Resume.pdf"
              download="Akhil-Resume.pdf"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-300 border border-white/10 rounded-lg hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
            >
              <FiDownload size={15} />
              Resume
            </a>

            {/* Hire Me */}
            <NavLink
              to="/contact"
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
            >
              Hire Me
              <FiArrowUpRight size={16} />
            </NavLink>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:text-blue-500 transition-colors z-50"
          >
            {isOpen ? <IoClose size={27} /> : <IoMenu size={27} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-[#0f0f0f] h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 px-4 py-5">

          {/* Links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg font-medium transition-all ${
                    isActive
                      ? "text-blue-500 bg-blue-500/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="flex gap-2 mt-5">

            <a
              href="/Akhil_Resume.pdf"
              download="Akhil-Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-gray-300 border border-white/10 rounded-lg hover:text-white hover:border-blue-500/50 transition-all"
            >
              <FiDownload size={15} />
              Resume
            </a>

            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex-1 flex items-center justify-center gap-1 px-3 py-2.5 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
            >
              Hire Me
              <FiArrowUpRight size={16} />
            </NavLink>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;