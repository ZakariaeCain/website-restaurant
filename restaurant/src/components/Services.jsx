import React, { useRef, useEffect, useState } from "react";

export default function Services() {
  const cardsRef = useRef([]);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => [...new Set([...prev, entry.target])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const cardsData = [
    {
      img: "/vegenicon.png",
      title: "Vegan dishes",
      text: "are part of our menu",
    },
    {
      img: "/falillieicon.png",
      title: "kids menu",
      text: "We provide a",
    },
    {
      img: "/musicicon.png",
      title: "live music",
      text: "Enjoy",
    },
    {
      img: "/reservationicon.png",
      title: "Table reservations",
      text: "available",
    },
  ];

  return (
    <div className="py-12 px-4 text-center bg-[#151414]">
      <h2
        className="text-4xl font-bold text-[#ffffff] mb-10"
        style={{ fontFamily: "'Knewave', cursive" }}
      >
        <span className="mx-4">~</span> Some services{" "}
        <span className="mx-4">~</span>
      </h2>

      {/* les cartes */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto"
        style={{ fontFamily: "'Protest Riot', sans-serif" }}
      >
        {cardsData.map((card, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`bg-[#151414] p-4 shadow rounded text-white transition-all duration-700 ease-out transform ${
              visibleCards.includes(cardsRef.current[index])
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <img
              src={card.img}
              alt={card.title}
              className="mx-auto mb-2 w-20 h-20"
            />
            <p>
              {card.text}{" "}
              <strong className="text-red-500">{card.title}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
