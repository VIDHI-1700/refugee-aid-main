import React from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-white">RefugeeAid</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Empowering refugees with shelter, food, healthcare, education, and
            opportunities through a transparent and efficient digital platform.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/#about" className="hover:text-white">About</a></li>
            <li><a href="/#services" className="hover:text-white">Services</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:spoof1707@outlook.com" className="hover:text-white">
                spoof1707@outlook.com
              </a>
            </li>
            <li>
              <a href="tel:+911234567899" className="hover:text-white">
                +91 1234567899
              </a>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=Mumbai,India"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Mumbai, India
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        <p className="flex items-center justify-center gap-1">
          © {new Date().getFullYear()} RefugeeAid — Design & Developed by Vidhi Nevrekar
          <Heart size={14} />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
