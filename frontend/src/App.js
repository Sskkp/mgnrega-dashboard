import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion, useScroll } from "framer-motion";
import {
  Briefcase,
  Building,
  Users,
  Home,
  IndianRupee,
  Menu,
  X,
} from "lucide-react";

function App() {
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    fetch("http://localhost:5000/api/districts")
      .then((res) => res.json())
      .then((data) => setDistricts(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSelect = (e) => {
    const code = e.target.value;
    if (!code) {
      setSelectedDistrict(null);
      return;
    }
    setLoading(true);
    fetch(`http://localhost:5000/api/districts/${code}`)
      .then((res) => res.json())
      .then((data) => {
        setSelectedDistrict(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const stats = [
    { title: "Active Workers (2025-26)", value: "12.24 Cr", icon: <Users size={32} /> },
    { title: "Assets Created (Since Inception)", value: "9.41 Cr", icon: <Building size={32} /> },
    { title: "Person Days Generated (2025-26)", value: "144.56 Cr", icon: <Briefcase size={32} /> },
    { title: "DBT Transactions (2025-26)", value: "22.94 Cr", icon: <IndianRupee size={32} /> },
    { title: "Households Benefitted (2025-26)", value: "4.45 Cr", icon: <Home size={32} /> },
    { title: "Individual Category Works (2025-26)", value: "1.79 Cr", icon: <Home size={32} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans overflow-x-hidden">
      {/* 🌿 NAVBAR */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-gradient-to-r from-[#0a5a24]/90 via-[#0b6623]/90 to-[#0e8a2a]/90 
  text-white shadow-[0_4px_30px_rgba(0,0,0,0.2)] border-b border-green-900/40`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-3">
          {/* 🌿 Logo Section */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <img
              src="/images/ashoka.jpg"
              //alt="Emblem of India"
              className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-lg"
            />
            <div className="flex flex-col leading-tight">
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight drop-shadow-md">
                NREGA Dashboard
              </h1>
              <p className="text-xs md:text-sm text-[#d3f5d3] font-medium">
                Government of India
              </p>
            </div>
          </motion.div>

          {/* 🌟 Desktop Nav Links */}
          {/* 🌟 Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide relative">
            {["Home", "About"].map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="relative group overflow-hidden"
              >
                <span className="text-white hover:text-yellow-300 transition-colors duration-300">
                  {link}
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}

            {/* 🗺️ Dashboard Link — points to District Overview */}
            <motion.a
              href="#district"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative group overflow-hidden"
            >
              <span className="text-white hover:text-yellow-300 transition-colors duration-300">
                Dashboard
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </motion.a>

            {/* 🌾 Schemes Dropdown */}
            <div className="relative group">
              <button className="text-white hover:text-yellow-300 transition-colors duration-300 focus:outline-none">
                Schemes ▾
              </button>
              <div className="absolute left-0 mt-2 w-64 bg-white text-green-900 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all duration-300 z-50">
                <a
                  href="#schemes"
                  className="block px-4 py-2 hover:bg-green-100 font-medium border-b border-gray-200"
                >
                  Pradhan Mantri Awas Yojana (PMAY)
                </a>
                <a
                  href="#schemes"
                  className="block px-4 py-2 hover:bg-green-100 font-medium border-b border-gray-200"
                >
                  Krishi Sinchai Yojana (PMKSY)
                </a>
                <a
                  href="#schemes"
                  className="block px-4 py-2 hover:bg-green-100 font-medium border-b border-gray-200"
                >
                  Deen Dayal Kaushalya Yojana (DDU-GKY)
                </a>
                <a
                  href="#schemes"
                  className="block px-4 py-2 hover:bg-green-100 font-medium"
                >
                  Mahatma Gandhi NREGA
                </a>
              </div>
            </div>

            {/* 📞 Contact */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative group overflow-hidden"
            >
              <span className="text-white hover:text-yellow-300 transition-colors duration-300">
                Contact
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          </div>



          {/* 🍔 Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none"
            >
              {menuOpen ? (
                <X
                  size={30}
                  className="text-yellow-300 transition-transform duration-300 rotate-180"
                />
              ) : (
                <Menu size={30} className="text-yellow-300 transition-transform duration-300" />
              )}
            </motion.button>
          </div>
        </div>

        {/* 📱 Mobile Dropdown */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-gradient-to-r from-[#0b6623]/95 to-[#0e8a2a]/95 border-t border-green-600 flex flex-col space-y-4 px-6 py-4 text-sm font-semibold shadow-lg"
          >
            {["Home", "About", "Dashboard", "Schemes", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-yellow-300 transition duration-300"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </motion.nav>


      {/* 🏞️ BANNER */}
      <section className="mt-16 w-full">
        <img src="/images/MNREGA.jpg" alt="Banner" className="w-full h-64 md:h-80 object-cover shadow-md" />
      </section>

      {/* 🌾 HERO SECTION */}
      <section
        id="home"
        className="relative h-[100vh] flex flex-col justify-center items-center text-green-900 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/workers.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.div className="relative z-10 text-center px-6 mb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-200 mb-4 drop-shadow-lg">
            MAHATMA GANDHI NREGA Dashboard
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed">
            Empowering Rural India through guaranteed employment, sustainable livelihoods, and inclusive development.
          </p>
          <a
            href="#district"
            className="mt-10 inline-block bg-green-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-green-800 transition"
          >
            Explore ↓
          </a>
        </motion.div>

        {/* 📊 Stats Overlay */}
        <div className="relative z-10 mt-6 max-w-7xl w-full mx-auto px-6 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-700 to-green-800 text-white rounded-2xl shadow-xl p-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-lg font-medium">{item.title}</p>
                  <h3 className="text-3xl font-bold mt-2">{item.value}</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-full">{item.icon}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🌿 ABOUT SECTION */}
      <section id="about" className="bg-white py-16 border-t-4 border-green-800">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              Vision of Mahatma Gandhi NREGA
            </h2>
            <p className="text-gray-700 mb-4">
              The Mahatma Gandhi National Rural Employment Guarantee Act aims to enhance livelihood security by providing at least 100 days of guaranteed wage employment in rural areas.
            </p>
            <p className="text-gray-700">
              It ensures inclusion, strengthens the rural economy, and creates durable assets — embodying Gandhi’s vision of empowering rural India through dignity of labour.
            </p>
          </div>
          <img src="/images/family.png" alt="Rural Family" className="rounded-xl shadow-lg object-contain w-full h-auto" />
        </div>
      </section>

      {/* 🗺️ DISTRICT SECTION */}
      <section
        id="district"
        className="relative py-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/development.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold text-yellow-300 mb-10">
            District Overview
          </h2>

          <div className="mb-10 flex justify-center">
            <select
              className="p-3 rounded-md bg-white text-green-800 font-semibold shadow-md focus:ring-2 focus:ring-yellow-400"
              onChange={handleSelect}
            >
              <option value="">Select State / UT</option>
              {districts.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-thin scrollbar-thumb-yellow-500 scrollbar-track-green-900">
            {(selectedDistrict ? [selectedDistrict] : districts).map((d, i) => (
              <div
                key={i}
                className="min-w-[250px] bg-white/90 text-green-900 rounded-xl shadow-lg border border-yellow-400 flex-shrink-0 overflow-hidden"
              >
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-3 text-center text-green-800">{d.name}</h3>
                  <p className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded mb-2">
                    Active Workers: {d.activeWorkers?.toLocaleString() || "—"}
                  </p>
                  <p className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded mb-2">
                    Persondays: {d.personDays?.toLocaleString() || "—"}
                  </p>
                  <p className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded">
                    Assets Created: {d.assetsCreated?.toLocaleString() || "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🪴 CONTACT */}
      <section id="contact" className="bg-green-100 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-800 mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-6">
            Ministry of Rural Development, Government of India <br />
            Email: support@nrega.gov.in | Helpline: 1800-345-6789
          </p>
        </div>
      </section>

      <footer className="bg-green-800 text-yellow-200 py-6 text-center text-sm">
        © 2025 NREGA Dashboard | Ministry of Rural Development, Govt. of India
      </footer>
    </div>
  );
}

export default App;
