import React from "react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-green-600 to-yellow-100 min-h-screen font-sans">
      {/* 🌿 Navbar */}
      <nav className="bg-green-800 text-white shadow-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold">MGNREGA Dashboard</h1>
          <ul className="flex space-x-6 text-lg">
            <li className="hover:text-yellow-300 cursor-pointer">Home</li>
            <li className="hover:text-yellow-300 cursor-pointer">About</li>
            <li className="hover:text-yellow-300 cursor-pointer">Dashboard</li>
            <li className="hover:text-yellow-300 cursor-pointer">Contact</li>
          </ul>
        </div>
      </nav>

      {/* 🌾 Hero Section */}
      <section className="flex flex-col justify-center items-center text-center h-screen px-6 pt-20">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold text-white mb-4 drop-shadow-lg"
        >
          MGNREGA Dashboard
        </motion.h1>
        <p className="text-lg text-yellow-50 max-w-3xl">
          The Mahatma Gandhi National Rural Employment Guarantee Act aims to enhance livelihood
          security in rural areas by providing at least 100 days of wage employment every year
          to every household.
        </p>
        <motion.a
          href="#gallery"
          whileHover={{ scale: 1.05 }}
          className="mt-8 bg-yellow-400 text-green-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300"
        >
          Explore Dashboard ↓
        </motion.a>
      </section>

      {/* 🏞️ Scrolling Image Section */}
      <section id="gallery" className="bg-yellow-50 py-20">
        <h2 className="text-center text-3xl font-bold text-green-800 mb-10">Empowering Rural India</h2>
        <div className="grid md:grid-cols-3 gap-6 px-10">
          <motion.img
            whileHover={{ scale: 1.05 }}
            src="https://rural.nic.in/sites/default/files/styles/large/public/mgnrega1.jpg"
            alt="MGNREGA Work 1"
            className="rounded-2xl shadow-lg"
          />
          <motion.img
            whileHover={{ scale: 1.05 }}
            src="https://rural.nic.in/sites/default/files/styles/large/public/mgnrega2.jpg"
            alt="MGNREGA Work 2"
            className="rounded-2xl shadow-lg"
          />
          <motion.img
            whileHover={{ scale: 1.05 }}
            src="https://rural.nic.in/sites/default/files/styles/large/public/mgnrega3.jpg"
            alt="MGNREGA Work 3"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
}
