import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="Footer"
      className="bg-[#191716] text-[#e0e2db] px-6 md:px-20 py-16 mt-20"
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">

        {/* Brand + Description */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#e6af2e]">
            Raj Chaudhari
          </h2>
          <p className="text-[#e0e2db]/80 leading-relaxed">
            Let’s build something amazing together! I’m open to new projects, creative ideas, and opportunities to contribute to your vision.
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 mt-6">
            <a
              href="https://www.linkedin.com/in/raj-chaudhari-2a34aa254"
              className="text-[#e0e2db] hover:text-[#e6af2e] transition text-2xl"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Rajchaudhari9022"
              className="text-[#e0e2db] hover:text-[#e6af2e] transition text-2xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.instagram.com/rjchaudhari_/"
              className="text-[#e0e2db] hover:text-[#e6af2e] transition text-2xl"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#e6af2e]">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="#Home" className="hover:text-[#e6af2e] transition">Home</a></li>
            <li><a href="#About" className="hover:text-[#e6af2e] transition">About</a></li>
            <li><a href="#Skills" className="hover:text-[#e6af2e] transition">Skills</a></li>
            <li><a href="#Projects" className="hover:text-[#e6af2e] transition">Projects</a></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#e6af2e]">Contact</h3>
          <div className="space-y-4">

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#e6af2e]" size={20} />
              <p>+91 90222 62159</p>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-[#e6af2e]" size={20} />
              <p>rajchaudhari9022@gmail.com</p>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-[#e6af2e]" size={20} />
              <p>Jalgaon, Maharashtra, India</p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Footer Line */}
      <div className="mt-12 border-t border-[#e0e2db]/20 pt-6 text-center text-[#e0e2db]/70">
        © {new Date().getFullYear()} Raj Chaudhari | All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
