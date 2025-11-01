import React from "react";

export default function Home() {
  return (
    <section
      className="relative h-[100vh] flex flex-col justify-center items-center text-green-900 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/workers.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-200 mb-4 drop-shadow-lg">
          MAHATMA GANDHI NREGA Dashboard
        </h1>
        <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed">
          Empowering Rural India through guaranteed employment, sustainable
          livelihoods, and inclusive development.
        </p>
        <a
          href="/dashboard"
          className="mt-10 inline-block bg-green-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-green-800 transition"
        >
          Explore ↓
        </a>
      </div>
    </section>
  );
}
