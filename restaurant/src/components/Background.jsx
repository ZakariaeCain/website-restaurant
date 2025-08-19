import React from "react";

export default function Background() {
  return (
    <div id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: "url('/background1.jpg')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 flex flex-col items-start justify-center h-full pl-12">
        <h1
          className="text-6xl md:text-8xl font-bold text-white leading-tight mb-8"
          style={{ fontFamily: "Playfair Display, serif", letterSpacing: "2px", textShadow: "2px 2px 12px #000" }}
        >
          Savor the Flavor, <br /> Crafted with Care
        </h1>
        
        <div className="flex flex-wrap gap-6 mt-6 justify-center">
          {/* View Menu button */}
          <button
            onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
            className="px-14 py-4 border-2 border-red-600 text-red-600 font-extrabold text-lg tracking-wide rounded-2xl shadow-lg backdrop-blur-md bg-white/10 hover:bg-red-600 hover:text-white hover:border-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            style={{ fontFamily: "Playfair Display, serif", letterSpacing: "1.2px" }}
          >
            View Menu →
          </button>

          {/* Book a Table button */}
          <button
            onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
            className="px-14 py-4 bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white font-extrabold text-lg tracking-wide rounded-2xl shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-red-600 relative overflow-hidden group"
            style={{ fontFamily: "Playfair Display, serif", letterSpacing: "1.2px" }}
          >
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></span>
            <span className="relative z-10 group-hover:text-red-600">Book a Table</span>
          </button>
        </div>
      </div>
    </div>
  );
}
