import { useState } from "react";
import { FiDownload, FiArrowUpRight, FiSun, FiMoon } from "react-icons/fi";
import { IoClose, IoMenu } from "react-icons/io5";

import theme from "../Pages/theme/Theme";

function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "#home", label: "Home" },
    { path: "#about", label: "About" },
    { path: "#projects", label: "Projects" },
    { path: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 ${theme.bgNav} backdrop-blur-md ${theme.borderNav} ${theme.transition}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className={`${theme.textPrimary} text-[24px] font-extrabold tracking-[-0.04em] z-50`}
          >
            AKHIL<span className={theme.accentRedDot}>.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={`relative py-2 text-sm font-medium transition-colors ${theme.textSecondary} hover:text-gray-900 dark:hover:text-white`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className={`w-9 h-9 flex items-center justify-center rounded-lg border ${theme.borderWhite10} ${theme.bgButtonLight} text-gray-700 dark:text-gray-300 hover:text-blue-500 ${theme.borderBlueHover} transition-all`}
            >
              {darkMode ? <FiSun size={17} /> : <FiMoon size={17} />}
            </button>

            {/* Download */}
            <a
              href="/Akhil_Resume.pdf"
              download="Akhil-Resume.pdf"
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 border ${theme.borderWhite10} rounded-lg hover:text-blue-500 dark:hover:text-white ${theme.borderBlueHover} hover:bg-blue-500/10 transition-all`}
            >
              <FiDownload size={15} />
              Resume
            </a>

            {/* Hire Me */}
            <a
              href="#contact"
              className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold ${theme.btnSolidBlue} rounded-lg ${theme.btnSolidBlueHover} transition-all`}
            >
              Hire Me
              <FiArrowUpRight size={16} />
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center gap-1">

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
            >
              {darkMode ? <FiSun size={19} /> : <FiMoon size={19} />}
            </button>

            {/* Menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${theme.textPrimary} p-2 hover:text-blue-500 transition-colors z-50`}
            >
              {isOpen ? <IoClose size={27} /> : <IoMenu size={27} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className={`md:hidden fixed inset-0 top-16 ${theme.bgNavMobileMenu} h-[calc(100vh-4rem)] overflow-y-auto border-t ${theme.borderWhite10} px-4 py-5`}
        >

          {/* Links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${theme.textSecondary} hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="flex gap-2 mt-5">

            {/* Resume */}
            <a
              href="/Akhil_Resume.pdf"
              download="Akhil-Resume.pdf"
              onClick={() => setIsOpen(false)}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 border ${theme.borderWhite10} rounded-lg hover:text-blue-500 ${theme.borderBlueHover} transition-all`}
            >
              <FiDownload size={15} />
              Resume
            </a>

            {/* Hire Me */}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={`flex-1 flex items-center justify-center gap-1 px-3 py-2.5 text-sm font-semibold ${theme.btnSolidBlue} rounded-lg ${theme.btnSolidBlueHover} transition-all`}
            >
              Hire Me
              <FiArrowUpRight size={16} />
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;