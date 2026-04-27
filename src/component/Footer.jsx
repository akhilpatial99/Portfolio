import { Link } from 'react-router-dom';

 function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0f0f] border-t border-gray-700 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-blue-500 font-bold text-lg mb-4">Portfolio</h3>
            <p className="text-gray-400 text-sm">Building amazing digital experiences</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-blue-500 text-sm transition-all">About</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Projects</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href="https://github.com/akhilpatial99" className="text-gray-400 hover:text-blue-500 text-sm transition-all">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/akhil-742b51356?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_ap" className="text-gray-400 hover:text-blue-500 text-sm transition-all">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/?hl=en" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-gray-700 rounded text-white text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© {currentYear} Your Portfolio. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-blue-500 text-sm transition-all">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
