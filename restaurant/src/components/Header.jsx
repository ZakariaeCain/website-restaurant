import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHashScroll = (hash) => {
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        const yOffset = -80; // Offset for fixed header
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.replace("#", "");
      setTimeout(() => handleHashScroll(hash), 100);
    }
  }, [location]);

  const navLinks = [
    { to: "/#home", label: "HOME", hash: "home" },
    { to: "/#about", label: "About", hash: "about" },
    { to: "/#gallery", label: "Gallery", hash: "gallery" },
    { to: "/#menu", label: "Menu", hash: "menu" },
    { to: "/#chef", label: "Our Chef", hash: "chef" },
    { to: "/#booking", label: "Booking", hash: "booking" },
    { to: "/#reviews", label: "Reviews", hash: "reviews" },
    { to: "/#contact", label: "Contact Us", hash: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-10 py-2 transition-colors duration-300 ${
        isScrolled ? "bg-black/80" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex justify-between items-center px-2">
        <img
          src="/logo.png"
          alt="Logo"
          className="h-14 w-auto mr-6 cursor-pointer transform transition-transform duration-300 hover:-translate-x-1"
          onClick={(e) => {
            if (location.pathname === "/") {
              // If on the homepage, scroll to #home
              e.preventDefault();
              handleHashScroll("home");
              window.history.pushState(null, "", "/#home");
            } else {
              // If on another page, navigate to homepage with #home
              navigate("/#home");
            }
          }}
        />

        <div className="flex space-x-6">
          {navLinks.map(({ to, label, hash }) => (
            <Link
              key={to}
              to={to}
              className="text-white text-xl font-semibold hover:text-red-500 transition-colors duration-300"
              style={{ fontFamily: "Chewy, cursive" }}
              onClick={(e) => {
                if (location.pathname === "/") {
                  e.preventDefault();
                  handleHashScroll(hash);
                  window.history.pushState(null, "", to);
                }
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
