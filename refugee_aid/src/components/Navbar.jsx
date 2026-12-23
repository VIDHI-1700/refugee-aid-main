import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-md"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-blue-600">
          RefugeeAid
        </Link>

        {/* Menu */}
        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          <NavLink 
            to="/" 
            className={({ isActive }) =>
              isActive ? "text-blue-600 font-bold transition" : "hover:text-blue-600 transition"
            }
          >
            Home
          </NavLink>

          {/* Scroll to About section */}
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>

          {/* Scroll to Services section */}
          <a href="#services" className="hover:text-blue-600 transition">
            Services
          </a>

          <NavLink 
            to="/contact" 
            className={({ isActive }) =>
              isActive ? "text-blue-600 font-bold transition" : "hover:text-blue-600 transition"
            }
          >
            Contact
          </NavLink>

          {/* Emergency Page */}
          <NavLink 
            to="/emergency" 
            className={({ isActive }) =>
              isActive ? "text-red-600 font-bold transition" : "hover:text-red-600 transition"
            }
          >
            Emergency
          </NavLink>

          {/*Ngo*/}
         <a href="/#ngo"className="hover:text-blue-600 transition">
          NGO
         </a>
        {/* donation page */}
        <NavLink
          to="/donation"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold transition" : "hover:text-blue-600 transition"
          }
        >
          Donation
        </NavLink>
        </div>


        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            to="/login"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;