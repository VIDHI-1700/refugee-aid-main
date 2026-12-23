import { motion } from "framer-motion";
import React from "react";

const ServiceCard = ({ icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition"
    >
      <div className="flex items-center justify-center w-14 h-14 mx-auto rounded-full bg-blue-100 text-blue-600 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;