import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [loading, setLoading] = useState(false);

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

  return (
    <section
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
        <div className="flex overflow-x-auto gap-6 pb-4">
          {(selectedDistrict ? [selectedDistrict] : districts).map((d, i) => (
            <div
              key={i}
              className="min-w-[250px] bg-white/90 text-green-900 rounded-xl shadow-lg border border-yellow-400 flex-shrink-0 overflow-hidden"
            >
              <div className="p-5">
                <h3 className="text-lg font-bold mb-3 text-center text-green-800">
                  {d.name}
                </h3>
                <div className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded mb-2">
                  Active Workers: {d.activeWorkers?.toLocaleString() || "—"}
                </div>
                <div className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded mb-2">
                  Persondays: {d.personDays?.toLocaleString() || "—"}
                </div>
                <div className="bg-yellow-300 text-sm font-semibold py-2 px-3 rounded">
                  Assets Created: {d.assetsCreated?.toLocaleString() || "—"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
