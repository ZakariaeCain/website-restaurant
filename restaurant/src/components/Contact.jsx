import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Contact() {
  const [position, setPosition] = useState({ lat: null, lng: null });

  useEffect(() => {
    // Check if a previously saved location exists
    const saved = localStorage.getItem('user_position');
    if (saved) {
      setPosition(JSON.parse(saved));
    } else {
      // Get current user location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const coords = {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            };
            setPosition(coords);
            localStorage.setItem('user_position', JSON.stringify(coords));
          },
          (err) => {
            console.error('Location error:', err);
          }
        );
      } else {
        alert('Geolocation not supported');
      }
    }

    // Initialize AOS
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div id="contact" className="bg-[#0f0f0f] text-[#ffffff] min-h-screen flex flex-col items-center justify-center text-center px-4 py-12 font-serif">
      
      <h2
        className="text-4xl font-bold text-[#ffffff] mb-10"
        style={{ fontFamily: "'Knewave', cursive" }}
      >
        <span className="mx-4">~</span> Contact us <span className="mx-4">~</span>
      </h2>

      {/* Map */}
      <div 
        data-aos="fade-up"
        data-aos-delay="400"
        className="flex justify-center mb-10 w-full"
      >
        {position.lat && position.lng ? (
          <iframe
            src={`https://www.google.com/maps?q=${position.lat},${position.lng}&z=15&output=embed`}
            width="1000"
            height="250"
            className="mx-auto rounded shadow-lg border border-[#e11e1e] hover:scale-[1.02] transition-transform duration-500"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        ) : (
          <p className="text-white">Loading your location for the first time...</p>
        )}
      </div>

      {/* Form + Info */}
      <div className="grid md:grid-cols-2 gap-10 w-full max-w-6xl">
        
        {/* Form */}
        <div 
          data-aos="fade-right"
          data-aos-delay="600"
          className="flex flex-col items-center"
        >
          <h2 className="text-2xl mb-4">Write to us</h2>
          <form className="flex flex-col gap-4 w-full max-w-md">
            <input 
              type="text" 
              placeholder="Name" 
              className="bg-transparent border border-[#e11e1e] p-2 focus:outline-none text-white focus:border-red-400 transition-colors duration-300" 
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-transparent border border-[#e11e1e] p-2 focus:outline-none text-white focus:border-red-400 transition-colors duration-300" 
            />
            <textarea 
              placeholder="Message" 
              rows="4" 
              className="bg-transparent border border-[#e11e1e] p-2 focus:outline-none text-white focus:border-red-400 transition-colors duration-300" 
            />
            <button className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg mx-auto">Send</button>
          </form>
        </div>

        {/* Additional Info */}
        <div 
          data-aos="fade-left"
          data-aos-delay="600"
          className="flex flex-col items-center justify-center"
        >
          <h2 className="text-2xl mb-4 text-[#e11e1e]">Additional Info</h2>
            <p className="hover:text-red-400 transition-colors duration-300">Address: Example Street, City, Country</p>
            <p className="hover:text-red-400 transition-colors duration-300">Phone: +123 456 789</p>
            <p className="hover:text-red-400 transition-colors duration-300">✉ Email: example@email.com</p>
            <p className="hover:text-red-400 transition-colors duration-300">Business Hours: Mon - Fri, 9:00 AM - 6:00 PM</p>
        </div>
      </div>
    </div>
  );
}
