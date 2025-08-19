import React, { useState } from "react";
import Header from "./Header";


const reviews = [
  { name: "Sarah M.", image: "/profileicon.png", text: "Absolutely delicious! The atmosphere was perfect.", stars: 5 },
  { name: "John D.", image: "/profileicon.png", text: "Great service and tasty food. Will come again!", stars: 4 },
  { name: "Emily R.", image: "/profileicon.png", text: "A wonderful experience from start to finish.", stars: 5 },
  { name: "Mike W.", image: "/profileicon.png", text: "The steak was cooked to perfection!", stars: 5 },
  { name: "Anna P.", image: "/profileicon.png", text: "Loved the desserts!", stars: 4 },
  { name: "James L.", image: "/profileicon.png", text: "Friendly staff and cozy place.", stars: 5 },
  { name: "Sophia T.", image: "/profileicon.png", text: "Amazing drinks and cocktails.", stars: 4 },
  { name: "Robert F.", image: "/profileicon.png", text: "Best place in town!", stars: 5 },
  { name: "Linda H.", image: "/profileicon.png", text: "Great vibe and music.", stars: 4 },
  { name: "David K.", image: "/profileicon.png", text: "Fantastic service!", stars: 5 },
];

export default function TopReviews() {
  const [page, setPage] = useState(0);
  const reviewsPerPage = 6;

  const startIndex = page * reviewsPerPage;
  const selectedReviews = reviews.slice(startIndex, startIndex + reviewsPerPage);

  const nextPage = () => {
    if ((page + 1) * reviewsPerPage < reviews.length) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <>
    <Header />
      <section className="bg-[#0f0f0f] py-16 text-white">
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
            {selectedReviews.map((review, index) => (
              <div
                key={index}
                className="border border-[#e11e1e] rounded-xl p-6 flex flex-col items-center text-center"
              >
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-20 h-20 rounded-full mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-[#e11e1e] mb-2">{review.name}</h3>
                <div className="flex justify-center mb-2 text-[#ddd]">
                  {"★".repeat(review.stars)}
                </div>
                <p className="italic text-sm text-[#ddd]">{review.text}</p>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevPage}
              disabled={page === 0}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-base tracking-wide rounded-lg shadow-lg disabled:opacity-50"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              ◀ Prev
            </button>
            <button
              onClick={nextPage}
              disabled={(page + 1) * reviewsPerPage >= reviews.length}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-base tracking-wide rounded-lg shadow-lg disabled:opacity-50"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Next ▶
            </button>
          </div>
        </div>
      </section>

      {/* Add a Review Section - */}
      <section className="bg-[#151414] py-16 px-6 text-center w-full">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm text-gray-400 uppercase tracking-widest">
            Add a review
          </p>
          <h2
            className="text-4xl font-bold text-[#ffffff] mb-10"
            style={{ fontFamily: "'Knewave', cursive" }}
          >
            <span className="mx-4">~</span> Add a Review <span className="mx-4">~</span>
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
              <option value="" disabled selected>
                Select rating
              </option>
              {[5, 4, 3, 2, 1].map((star) => (
                <option key={star} value={star}>
                  {star} Stars
                </option>
              ))}
            </select>
            <textarea
              placeholder="Write your review..."
              rows="5"
              className="bg-transparent border border-red-500 p-3 rounded focus:outline-none md:col-span-2 text-white placeholder-gray-400"
            ></textarea>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg md:col-span-2"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Submit Review →
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
