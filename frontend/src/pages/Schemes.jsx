import React, { useState } from "react";

export default function Schemes() {
  const [selected, setSelected] = useState("");

  const schemes = {
    "PM Awas Yojana": "Affordable housing for rural poor.",
    "PM Kisan Samman Nidhi": "Income support to all farmer families.",
    "PM Garib Kalyan Rojgar Abhiyaan": "Employment generation for migrant workers.",
    "Jal Jeevan Mission": "Drinking water for every rural household.",
  };

  return (
    <section className="py-20 bg-green-50 text-center">
      <h2 className="text-3xl font-bold text-green-800 mb-6">Government Schemes</h2>
      <select
        className="p-3 rounded-md border border-green-600 focus:ring-2 focus:ring-green-500"
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">Select a Scheme</option>
        {Object.keys(schemes).map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      {selected && (
        <div className="mt-6 mx-auto max-w-2xl bg-white shadow-md p-6 rounded-xl border-l-4 border-green-600">
          <h3 className="text-xl font-semibold text-green-800 mb-3">{selected}</h3>
          <p className="text-gray-700">{schemes[selected]}</p>
        </div>
      )}
    </section>
  );
}
