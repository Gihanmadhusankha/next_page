import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="contact" className="w-full bg-indigo-900 text-gray-100 py-8 px-4 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        {/* Column 1 */}
        <div>
          <h2 className="text-xl font-bold mb-3">About</h2>
         
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="text-xl font-bold mb-3">Quick Links</h2>
          <ul className="text-sm space-y-2">
            <li className="hover:underline cursor-pointer">Home</li>
            <li className="hover:underline cursor-pointer">Services</li>
            <li className="hover:underline cursor-pointer">Projects</li>
            <li className="hover:underline cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="text-xl font-bold mb-3">Resources</h2>
          <ul className="text-sm space-y-2">
            <li className="hover:underline cursor-pointer">Blog</li>
            <li className="hover:underline cursor-pointer">Docs</li>
            <li className="hover:underline cursor-pointer">Tutorials</li>
            <li className="hover:underline cursor-pointer">Support</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h2 className="text-xl font-bold mb-3">Follow Me</h2>
          <div className="flex items-center gap-4 text-lg">
            <a href="#" className="hover:opacity-80"><FaGithub /></a>
            <a href="#" className="hover:opacity-80"><FaLinkedin /></a>
            <a href="#" className="hover:opacity-80"><FaEnvelope /></a>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="text-center text-xs text-gray-300 mt-6 border-t border-indigo-700 pt-4">
        © 2025 Gihan Madhushanka. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
