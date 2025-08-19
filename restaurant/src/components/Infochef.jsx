import React from "react";
import Header from "./Header";

const chefs = [
  {
    name: "Chef Ahmed Khaled",
    role: "Executive Chef",
    description:
      "An expert in French cuisine with over 15 years of experience in crafting fine dining dishes.",
    tags: ["French Cuisine", "Fine Dining", "Wine Pairing"],
    image: "/chef1.jpg",
  },
  {
    name: "Chef Marwan Mansour",
    role: "Pastry Specialist",
    description:
      "Passionate about elegant desserts and luxurious French mousses.",
    tags: ["Pastry", "Desserts", "French Mousses"],
    image: "/chef2.jpg",
  },
  {
    name: "Chef Sami Youssef",
    role: "Sushi Chef",
    description:
      "Creates authentic Japanese sushi with a modern artistic twist.",
    tags: ["Sushi", "Japanese Cuisine", "Modern Fusion"],
    image: "/chef3.jpg",
  },
];

export default function Infochef() {
  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen">
      <Header />
      <div className="pt-24 py-12 px-4 max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold text-[#ffffff] mb-10"
            style={{ fontFamily: "'Knewave', cursive" }}
          >
            <span className="mx-4">~</span> Reservations{" "}
            <span className="mx-4">~</span>
          </h2>
          <p
            className="text-gray-300 mt-2"
            style={{ fontFamily: "'Protest Riot', sans-serif" }}
          >
            Meet our exceptional culinary team, bringing passion and expertise
            to every dish
          </p>
        </div>

        {/* Chefs Grid */}
        <div className="grid md:grid-cols-3 gap-9">
          {chefs.map((chef, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center"
            >
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full h-[28rem] object-contain rounded-lg"
              />
              <h3 className="text-xl font-bold text-red-500 mt-4">
                {chef.name}
              </h3>
              <p className="text-gray-300">{chef.role}</p>
              <p className="text-gray-400 text-center mt-2">
                {chef.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {chef.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-red-500 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form Section */}
      <section className="mt-20 bg-[#151414] py-16 px-6 text-center w-full">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm text-gray-400 uppercase tracking-widest">
            Meet our chefs
          </p>
          <h2
            className="text-3xl font-bold my-4 text-white"
            style={{ fontFamily: "'Knewave', cursive" }}
          >
            <span className="mx-4">~</span> Leave a message for the chef{" "}
            <span className="mx-4">~</span>
          </h2>

          <form className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-transparent border border-red-500 p-3 rounded focus:outline-none text-white placeholder-gray-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="bg-transparent border border-red-500 p-3 rounded focus:outline-none text-white placeholder-gray-400"
            />
            <select className="bg-transparent border border-red-500 p-3 rounded focus:outline-none md:col-span-2 text-white">
              <option className="text-black">Select a Chef</option>
              {chefs.map((chef, i) => (
                <option key={i} value={chef.name}>
                  {chef.name}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Write your message..."
              rows="5"
              className="bg-transparent border border-red-500 p-3 rounded focus:outline-none md:col-span-2 text-white placeholder-gray-400"
            ></textarea>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg md:col-span-2"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Send Message →
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
