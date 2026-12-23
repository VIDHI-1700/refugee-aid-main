import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";
import {
  HeartHandshake,
  ShieldCheck,
  Users,
  Globe,
  UserCheck,
  ClipboardList,
  HelpingHand,
  Building2,
} from "lucide-react";

const Landing = () => {
  return (
    <div className="w-full">
      {/* HERO */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white max-w-3xl px-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Together We Can <span className="text-blue-400">Restore Hope</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Connecting refugees, NGOs & volunteers to deliver shelter, food,
            healthcare & education.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/request-help">
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition">
                Get Started
              </button>
            </Link>
            <Link to="/contact">
              <button className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition">
                Contact Us
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <Stat value="12K+" label="Refugees Helped" />
          <Stat value="250+" label="Volunteers" />
          <Stat value="120+" label="NGO Partners" />
          <Stat value="15+" label="Countries" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=1200&q=80"
            alt="about"
            className="rounded-2xl shadow-lg"
          />
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">About RefugeeAid</h2>
            <p className="text-gray-600 leading-relaxed">
              RefugeeAid is a humanitarian platform built to help displaced
              families connect with NGOs and volunteers to receive essential
              aid.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our mission is to restore dignity, safety, and opportunity for
              every refugee across the globe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Services</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <ServiceCard
              icon={<HeartHandshake size={28} />}
              title="Humanitarian Aid"
              description="Food, clothing & essentials."
            />
            <ServiceCard
              icon={<ShieldCheck size={28} />}
              title="Medical Support"
              description="Healthcare & emergency treatment."
            />
            <ServiceCard
              icon={<Users size={28} />}
              title="Education & Jobs"
              description="Learning & employment."
            />
            <ServiceCard
              icon={<Globe size={28} />}
              title="Global Network"
              description="Worldwide NGO support."
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Step
              icon={<UserCheck size={28} />}
              title="Register"
              text="Create your free account"
            />
            <Step
              icon={<ClipboardList size={28} />}
              title="Submit Request"
              text="Ask for aid & support"
            />
            <Step
              icon={<HelpingHand size={28} />}
              title="Get Help"
              text="NGO verifies & volunteers help"
            />
            <Step
              icon={<Building2 size={28} />}
              title="Rebuild Life"
              text="Start a new hopeful journey"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Testimonial
              name="Sunil Singh"
              text="Because of RefugeeAid, my family received shelter and food when we had nothing."
            />
            <Testimonial
              name="Sahil Jaisawal"
              text="Medical help through this platform saved my child's life."
            />
            <Testimonial
              name="Arjun Pal"
              text="Now I have a job and my children go to school. Thank you RefugeeAid."
            />
          </div>
        </div>
      </section>

      {/* PARTNER LOGOS */}
      <section id="ngo" className="py-16 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10">Trusted NGO Partners</h2>

        <div className="flex flex-wrap justify-center items-center gap-10">
          {/* UNHCR */}
          <a
            href="https://www.unhcr.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <img src="/images/partner/unhcr.png" alt="UNHCR" className="h-14" />
          </a>

          {/* UNICEF */}
          <a
            href="https://www.unicef.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <img src="/images/partner/unicef.png" alt="UNICEF" className="h-14" />
          </a>

          {/* Save the Children */}
          <a
            href="https://www.savethechildren.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <img src="/images/partner/save.png" alt="Save the Children" className="h-14" />
          </a>

          {/* Indian Red Cross */}
          <a
            href="https://indianredcross.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <img src="/images/partner/redcross.png" alt="Indian Red Cross Society" className="h-14" />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-blue-600 text-white text-center px-6">
        <h2 className="text-4xl font-bold mb-4">
          Become a Part of the Change
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg text-blue-100">
          Join thousands of volunteers making a difference.
        </p>
        <Link to="/register">
          <button className="px-10 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition">
            Register Now
          </button>
        </Link>
      </section>
    </div>
  );
};

            
const Stat = ({ value, label }) => (
  <div>
    <h3 className="text-4xl font-bold text-blue-600">{value}</h3>
    <p className="text-gray-600 mt-2">{label}</p>
  </div>
);

const Step = ({ icon, title, text }) => (
  <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
    <div className="text-blue-600 mb-3 flex justify-center">{icon}</div>
    <h4 className="font-semibold text-lg">{title}</h4>
    <p className="text-gray-500 mt-2">{text}</p>
  </div>
);

const Testimonial = ({ name, text }) => (
  <div className="bg-gray-50 rounded-xl shadow p-6">
    <p className="text-gray-600 italic">"{text}"</p>
    <h4 className="mt-4 font-semibold text-blue-600">{name}</h4>
  </div>
);

export default Landing;