import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import medalIcon from "/iconphone.png";
import customersIcon from "/iconemail.png";
import clockIcon from "/iconlocation.png";

export default function BookTable() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    email: "",
    time: "",
    phone: "",
    guests: "1 Person",
    requests: ""
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100,
    });
  }, []);

  // Update form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("⏳ Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Reservation confirmed! Thank you.");
        setFormData({
          name: "",
          date: "",
          email: "",
          time: "",
          phone: "",
          guests: "1 Person",
          requests: ""
        });
      } else {
        setMessage("❌ Failed: " + data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Error connecting to server.");
    }
  };

  return (
    <section id="booking" className="pt-24 pb-16 bg-[#0f0f0f] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 text-white text-center relative z-10">
        {/* Title */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-[#ffffff] mb-6">~ Reservations ~</h2>
          <h2 className="text-5xl text-[#e11e1e] mb-4 animate-pulse">━ BOOK A TABLE ━</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience culinary excellence in our elegant dining atmosphere. Reserve your table today for an unforgettable dining experience.
          </p>
        </div>

        {/* Contact Info */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
  <div 
    data-aos="flip-left"
    data-aos-delay="400"
    className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="relative z-10 flex flex-col items-center">
      <img src={medalIcon} alt="Phone" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
      <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Phone</p>
      <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>0777911300</p>
    </div>
  </div>

  <div 
    data-aos="flip-left"
    data-aos-delay="500"
    className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="relative z-10 flex flex-col items-center">
      <img src={customersIcon} alt="Email" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
      <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Email</p>
      <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>zakariaecain@gmail.com</p>
    </div>
  </div>

  <div 
    data-aos="flip-left"
    data-aos-delay="600"
    className="group relative bg-gradient-to-br from-black/60 to-black/20 p-6 rounded-2xl border border-[#e11e1e] hover:border-red-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 w-full"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="relative z-10 flex flex-col items-center">
      <img src={clockIcon} alt="Location" className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
      <p className="text-[#e11e1e] text-3xl font-bold mb-2" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Location</p>
      <p className="text-sm text-gray-300" style={{ fontFamily: "'Protest Riot', sans-serif" }}>Morocco</p>
    </div>
  </div>
</div>

        {/* Booking Form */}
        <div data-aos="zoom-in" className="relative bg-gradient-to-br from-[#151515] to-[#1a1a1a] rounded-3xl border border-[#e11e1e] p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">Reserve Your Table</h3>
            <p className="text-gray-400">Fill out the form below to secure your reservation</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full name" className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white" required />
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white" required />
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white" required />
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white" required />
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+212 6 1234 5678" className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white" required />
            <select name="guests" value={formData.guests} onChange={handleChange} className="p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white">
              <option className="text-black">1 Person</option>
              <option className="text-black">2 People</option>
              <option className="text-black">3 People</option>
              <option className="text-black">4 People</option>
              <option className="text-black">5+</option>
            </select>
            <textarea name="requests" value={formData.requests} onChange={handleChange} rows="4" placeholder="Special requests?" className="md:col-span-2 p-3 rounded-xl bg-black/30 border border-[#e11e1e] text-white"></textarea>

            <div className="md:col-span-2">
              <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-lg">✨ Book Your Table Now ✨</button>
            </div>
          </form>

          {message && <p className="text-center text-red-400 mt-4">{message}</p>}
        </div>
      </div>
    </section>
  );
}
