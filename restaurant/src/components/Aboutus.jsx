import React, { useRef, useEffect, useState } from "react";

export default function Aboutus() {
  const textRef = useRef(null);
  const imagesRef = useRef([]);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [visibleImages, setVisibleImages] = useState([]);

  useEffect(() => {
    // Observe the red text
    const textObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsTextVisible(true);
      },
      { threshold: 0.2 }
    );
    if (textRef.current) textObserver.observe(textRef.current);

    // Observe the images
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleImages((prev) => [...new Set([...prev, entry.target])]);
          }
        });
      },
      { threshold: 0.2 }
    );
    imagesRef.current.forEach((img) => {
      if (img) imgObserver.observe(img);
    });

    return () => {
      if (textRef.current) textObserver.unobserve(textRef.current);
      imagesRef.current.forEach((img) => {
        if (img) imgObserver.unobserve(img);
      });
    };
  }, []);

  const images = [
    { src: "/restauphoto.jpg", alt: "Image 1", width: "w-[400px]" },
    { src: "/transparant.png", alt: "Image 2", width: "w-auto" },
    { src: "/cooking.jpg", alt: "Image 3", width: "w-auto" },
  ];

  return (
    <div id="about" className="py-12 px-4 text-center bg-[#0f0f0f]">
      <h2
        className="text-4xl font-bold text-[#ffffff] mb-10"
        style={{ fontFamily: "'Knewave', cursive" }}
      >
        <span className="mx-4">~</span> About us <span className="mx-4">~</span>
      </h2>

      {/* Red text */}
      <div
        ref={textRef}
        className={`py-6 px-4 text-center transition-all duration-700 ease-out transform ${
          isTextVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
        style={{ fontFamily: "'Protest Riot', sans-serif" }}
      >
        <p className="text-red-500">
          Welcome to our restaurant, where we blend tradition with innovation to create <br />
          unforgettable dining experiences.
        </p>
      </div>

      {/* Images */}
      <div className="flex justify-center gap-6 mt-10">
        {images.map((img, index) => (
          <img
            key={index}
            ref={(el) => (imagesRef.current[index] = el)}
            src={img.src}
            alt={img.alt}
            className={`h-[600px] ${img.width} object-cover rounded transition-all duration-700 ease-out transform ${
              visibleImages.includes(imagesRef.current[index])
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
