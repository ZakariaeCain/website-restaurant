import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import medalIcon from "/iconmedal.png";
import customersIcon from "/iconcustomers.png";
import clockIcon from "/iconheur.png";

export default function ChefSection() {
  const navigate = useNavigate();
  
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100
    });
  }, []);

  return (
    <section id="chef" className="bg-[#111111] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Title - no animation */}
        <div className="text-center mb-10">
          <p className="text-[#e11e1e] text-sm tracking-widest uppercase">
            Meet Our Chef
          </p>
          <h2 className="text-4xl font-bold text-[#ffffff] mb-10" style={{ fontFamily: "'Knewave', cursive" }}>
            <span className="mx-4">~</span> OUR CHEF <span className="mx-4">~</span>
          </h2>
        </div>

        {/* Stats Row - with animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div 
            data-aos="flip-left"
            data-aos-delay="400"
            className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 flex flex-col items-center">
              <img src={medalIcon} alt="Awards" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>15+</p>
              <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Awards Won</p>
            </div>
          </div>

          <div 
            data-aos="flip-left"
            data-aos-delay="500"
            className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 flex flex-col items-center">
              <img src={customersIcon} alt="Customers" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>10k+</p>
              <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Happy Customers</p>
            </div>
          </div>

          <div 
            data-aos="flip-left"
            data-aos-delay="600"
            className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 flex flex-col items-center">
              <img src={clockIcon} alt="Experience" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>20+</p>
              <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Years Experience</p>
            </div>
          </div>
        </div>

        {/* Main Content - with animation */}
        <div className="grid md:grid-cols-3 items-center gap-10 py-12">
          {/* Left Image */}
          <div 
            data-aos="fade-right"
            data-aos-delay="700"
            className="flex justify-center"
          >
            <img
              src="/chef1.jpg"
              alt="Chef 1"
              className="rounded-xl w-[250px] md:w-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Center Text */}
          <div 
            data-aos="fade-up"
            data-aos-delay="800"
            className="text-center px-4"
          >
            <p className="mb-6 text-lg leading-7 text-gray-300 font-light" style={{ fontFamily: "'Protest Riot', sans-serif" }}>
              With over two decades of culinary expertise, our head chef brings
              a unique blend of traditional techniques and innovative approaches
              to every dish. Their passion for creating memorable dining
              experiences has earned them numerous accolades and the admiration
              of food enthusiasts worldwide.
            </p>
            <button
              onClick={() => navigate("/infochef")}
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Meet Our Team →
            </button>
          </div>

          {/* Right Image */}
          <div 
            data-aos="fade-left"
            data-aos-delay="700"
            className="flex justify-center"
          >
            <img
              src="/chef3.jpg"
              alt="Chef 2"
              className="rounded-xl w-[250px] md:w-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
