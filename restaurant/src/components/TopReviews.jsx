import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const reviews = [
  { name: "Sarah M.", image: "/profileicon.png", text: "Absolutely delicious! The atmosphere was perfect.", stars: 5 },
  { name: "John D.", image: "/profileicon.png", text: "Great service and tasty food. Will come again!", stars: 4 },
  { name: "Emily R.", image: "/profileicon.png", text: "A wonderful experience from start to finish.", stars: 5 },
  { name: "Michael B.", image: "/profileicon.png", text: "Loved the steak! Cooked exactly as I wanted.", stars: 5 },
  { name: "Anna S.", image: "/profileicon.png", text: "Nice ambiance but the service was a bit slow.", stars: 3 },
  { name: "David P.", image: "/profileicon.png", text: "Best restaurant in town, hands down!", stars: 5 },
  { name: "Laura W.", image: "/profileicon.png", text: "The desserts are to die for!", stars: 5 },
  { name: "Chris K.", image: "/profileicon.png", text: "Food was okay, but the drinks were amazing.", stars: 4 },
  { name: "Mia T.", image: "/profileicon.png", text: "Highly recommend the seafood platter.", stars: 5 },
  { name: "James L.", image: "/profileicon.png", text: "Service was friendly and quick.", stars: 4 },
  { name: "Sophia Z.", image: "/profileicon.png", text: "Perfect spot for a romantic dinner.", stars: 5 },
  { name: "Liam H.", image: "/profileicon.png", text: "Great value for money.", stars: 4 },
];

export default function TopReviews() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100
    });
  }, []);

  // Sort reviews in descending order by number of stars
  const top3Reviews = [...reviews]
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 3);

  return (
    <section id="reviews" className="bg-[#151414] py-16 text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Title */}
        <h2
          className="text-4xl font-bold text-[#ffffff] mb-10"
          style={{ fontFamily: "'Knewave', cursive" }}
        >
          <span className="mx-4">~</span> TOP REVIEWS <span className="mx-4">~</span>
        </h2>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {top3Reviews.map((review, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={400 + (index * 200)}
              className="border border-[#e11e1e] rounded-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 hover:border-red-400"
            >
              <img
                src={review.image}
                alt={review.name}
                className="w-20 h-20 rounded-full mb-4 object-cover hover:scale-110 transition-transform duration-300"
              />
              <h3 className="text-lg font-semibold text-[#e11e1e] mb-2 hover:text-red-400 transition-colors duration-300">{review.name}</h3>
              <div className="flex justify-center mb-2 text-[#ddd] hover:text-yellow-400 transition-colors duration-300">
                {"★".repeat(review.stars)}
              </div>
              <p className="italic text-sm text-[#ddd] hover:text-white transition-colors duration-300">{review.text}</p>
            </div>
          ))}
        </div>

        {/* Go to another page button */}
        <button
          data-aos="fade-up"
          data-aos-delay="1000"
          onClick={() => navigate("/morereviews")}
          className="mt-10 px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          View More Reviews Page
        </button>
      </div>
    </section>
  );
}
