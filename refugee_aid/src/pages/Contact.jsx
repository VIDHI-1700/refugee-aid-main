import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // reset form
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Contact <span className="text-indigo-600">Us</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Have questions, want to volunteer, or need help?  
            Reach out to us — we are always here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow p-8">
            <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
            <div className="space-y-5">
              <InfoCard icon={<Mail className="text-indigo-600" />} title="Email" value="spoof1707@outlook.com" />
              <InfoCard icon={<Phone className="text-indigo-600" />} title="Phone" value="+91 98765 43210" />
              <InfoCard icon={<MapPin className="text-indigo-600" />} title="Address" value="Mumbai, Maharashtra, India" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow p-8">
            <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="text-gray-600">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-600">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="text-gray-600">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Type your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// Updated InfoCard with clickable links
const InfoCard = ({ icon, title, value }) => {
  let href = "#";

  if (title === "Email") {
    href = `mailto:${value}`;
  } else if (title === "Phone") {
    href = `tel:${value.replace(/\s+/g, "")}`;
  } else if (title === "Address") {
    href = `https://maps.google.com/?q=${encodeURIComponent(value)}`;
  }

  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <a
          href={href}
          target={title === "Address" ? "_blank" : undefined}
          rel={title === "Address" ? "noopener noreferrer" : undefined}
          className="text-gray-500 hover:text-indigo-600 transition"
        >
          {value}
        </a>
      </div>
    </div>
  );
};

export default Contact;
