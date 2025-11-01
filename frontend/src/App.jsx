import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

// Import pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Schemes from "./pages/Schemes";
import Contact from "./pages/Contact";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans overflow-x-hidden">
        {/* 🌿 NAVBAR */}
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gradient-to-r from-[#0a5a24]/95 via-[#0b6623]/95 to-[#0e8a2a]/95 text-white shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-3">
            {/* 🌿 Logo Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center space-x-3"
            >
              <img
                src="/images/ashoka.png"
                alt="Emblem of India"
                className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-md"
              />
              <div className="flex flex-col leading-tight">
                <h1 className="text-lg md:text-xl font-extrabold tracking-tight">
                  MGNREGA Dashboard
                </h1>
                <p className="text-xs md:text-sm text-[#d3f5d3]">
                  Government of India
                </p>
              </div>
            </motion.div>

            {/* 🌟 Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide">
              {[
                { name: "Home", path: "/" },
                { name: "Dashboard", path: "/dashboard" },
                { name: "Schemes", path: "/schemes" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="relative group overflow-hidden"
                  >
                    <span className="text-white hover:text-yellow-300 transition-colors duration-300">
                      {link.name}
                    </span>
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* 🍔 Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMenuOpen(!menuOpen)}
                className="focus:outline-none"
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.button>
            </div>
          </div>

          {/* 📱 Mobile Dropdown */}
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-[#0b6623]/95 border-t border-green-600 flex flex-col space-y-3 px-6 py-4 text-sm font-medium shadow-lg"
            >
              {[
                { name: "Home", path: "/" },
                { name: "Dashboard", path: "/dashboard" },
                { name: "Schemes", path: "/schemes" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="hover:text-yellow-300 transition duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </motion.div>
          )}
        </motion.nav>

        {/* 🧭 ROUTING CONTENT */}
        <div className="pt-20"> {/* space below navbar */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* 🌿 FOOTER */}
        <footer className="bg-green-800 text-yellow-200 py-6 text-center text-sm mt-10">
          © 2025 NREGA Dashboard | Ministry of Rural Development, Govt. of India
        </footer>
      </div>
    </Router>
  );
}

export default App;
