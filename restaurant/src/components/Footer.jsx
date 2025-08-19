import React, { useEffect } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Footer() {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100
    });
  }, []);

  return (
    <footer className="bg-[#171717] text-gray-400 py-10 px-6 text-sm">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">
        
        {/* Logo + Description + Social Icons */}
        <div>
          <h1 className="text-2xl font-black tracking-wider mb-1 font-serif text-white">Cain</h1>
          <div className="bg-red-600 text-xs font-semibold px-2 py-0.5 w-fit mb-3 text-white">STEAKHOUSE*RE</div>
          <p className="leading-relaxed mb-4">
            Steakhouse the nunc bibe endum in finibus elit the solli citudin elit.
          </p>
          <div className="flex gap-3">
            <a href="#" className="border border-red-600 p-2 rounded-full hover:bg-red-600 transition hover:scale-110 transform duration-300"><FaFacebookF /></a>
            <a href="#" className="border border-red-600 p-2 rounded-full hover:bg-red-600 transition hover:scale-110 transform duration-300"><FaTwitter /></a>
            <a href="#" className="border border-red-600 p-2 rounded-full hover:bg-red-600 transition hover:scale-110 transform duration-300"><FaInstagram /></a>
            <a href="#" className="border border-red-600 p-2 rounded-full hover:bg-red-600 transition hover:scale-110 transform duration-300"><FaPinterestP /></a>
          </div>
        </div>

        {/* Phone & Email */}
        <div 
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h2 className="text-base mb-2 font-semibold text-white border-b border-gray-600 w-fit pb-1">Phone & Email</h2>
          <p className="hover:text-red-400 transition-colors duration-300">+1 203-123-0606</p>
          <p className="hover:text-red-400 transition-colors duration-300">zakariaecain@gmail.com</p>
        </div>

        {/* Address */}
        <div 
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <h2 className="text-base mb-2 font-semibold text-white border-b border-gray-600 w-fit pb-1">Our Address</h2>
          <p className="hover:text-red-400 transition-colors duration-300">24 King St, Charleston, SC</p>
          <p className="hover:text-red-400 transition-colors duration-300">29401 USA</p>
        </div>

        {/* Opening Hours */}
        <div 
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <h2 className="text-base mb-2 font-semibold text-white border-b border-gray-600 w-fit pb-1">Opening Hours</h2>
          <p className="hover:text-red-400 transition-colors duration-300">Mon-Fri: 5 PM - 10:30 PM</p>
          <p className="hover:text-red-400 transition-colors duration-300">Sunday: Closed</p>
        </div>
      </div>

      {/* Footer Rights */}
      <div 
        data-aos="fade-up"
        data-aos-delay="500"
        className="max-w-7xl mx-auto mt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2"
      >
        <p>© 2025 Winta. All rights reserved.</p>
        <a href="#" className="hover:underline hover:text-red-400 transition-colors duration-300">Terms & Conditions</a>
      </div>
    </footer>
  );
}
