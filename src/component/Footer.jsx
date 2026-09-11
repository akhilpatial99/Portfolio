import theme from "../Pages/theme/Theme";

 function Footer() {
  const currentYear = new Date().getFullYear();

  return (
  <footer className={`${theme.bgFooter} ${theme.borderNav} py-11 px-4`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className={`${theme.accentBlue} font-bold text-lg mb-4`}>Akhil Patial</h3>
            <p className="text-white text-sm">Building amazing digital experiences</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Home</a></li>
              <li><a href="#about" className="text-white hover:text-blue-500 text-sm transition-all duration-300">About</a></li>
              <li><a href="#projects" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Projects</a></li>
              <li><a href="#contact" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href="https://github.com/akhilpatial99" className="text-white hover:text-blue-500 text-sm transition-all duration-300">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/akhil-742b51356?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_ap" className="text-white hover:text-blue-500 text-sm transition-all duration-300">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/?hl=en" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Let's Connect</h4>
            <p className="text-white text-sm leading-6">
              akhilpatial1316@gmail.com
            </p>
            <a
              href="#contact"
              className={`${theme.btnGradient} inline-block mt-4 px-5 py-2 rounded-lg text-white text-sm font-semibold ${theme.transitionAll} hover:scale-105`}
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className={`${theme.borderNav} pt-8`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white text-sm">© {currentYear} Akhil. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Privacy Policy</a>
              <a href="#" className="text-white hover:text-blue-500 text-sm transition-all duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;