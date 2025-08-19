import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/navigation";

export default function Gallery() {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out",
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div id="gallery" className="bg-[#151414] py-16 px-4 text-center">
      <h2
        className="text-4xl font-bold text-[#ffffff] mb-10"
        style={{ fontFamily: "'Knewave', cursive" }}
      >
        <span className="mx-4">~</span> GALLERY <span className="mx-4">~</span>
      </h2>

      <Swiper
        data-aos="fade-up"
        data-aos-delay="400"
        modules={[Navigation]}
        navigation
        loop={true}
        spaceBetween={50}
        slidesPerView={1}
        className="max-w-6xl mx-auto"
      >
        {/* Slide 1 */}
        <SwiperSlide>
  <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto px-4">
    <img
      data-aos="zoom-in-right"
      data-aos-delay="600"
      src="/meat.jpg"
      alt="Grilled Meat Dish"
      className="w-full h-[500px] object-cover rounded shadow-lg hover:scale-105 transition-transform duration-500"
    />
    <div 
      data-aos="fade-left"
      data-aos-delay="800"
      className="text-left w-full md:max-w-xl px-4 md:px-0 flex flex-col justify-center min-h-[500px]"
    >
      <p className="italic text-yellow-300 mb-2 tracking-wide">Recommendation</p>
      <h3 className="text-3xl font-extrabold my-3 text-white drop-shadow-md">
        Premium Grilled Meat
      </h3>
      <p className="text-md text-white leading-relaxed">
        Savor the rich flavors of our premium grilled meat, cooked to perfection <br /> with a blend of traditional spices and herbs.
        <br />
        Juicy, tender, and full of aroma, it's a feast for all meat lovers.
      </p>
    </div>
  </div>
</SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
  <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto px-4">
    <img
      data-aos="zoom-in-right"
      data-aos-delay="600"
      src="/salad.jpg"
      alt="Fresh Salad Dish"
      className="w-full h-[500px] object-cover rounded shadow-lg hover:scale-105 transition-transform duration-500"
    />
    <div 
      data-aos="fade-left"
      data-aos-delay="800"
      className="text-left px-4 md:px-0 flex flex-col justify-center h-[500px] max-w-xl"
    >
      <p className="italic text-yellow-300 mb-2 tracking-wide">Recommendation</p>
      <h3 className="text-3xl font-extrabold my-3 text-white drop-shadow-md">
        Fresh & Vibrant Salad
      </h3>
      <p className="text-md text-white leading-relaxed">
        Discover flavors beyond your imagination with our garden-fresh salad, featuring a colorful mix of crisp greens and vibrant vegetables.
        <br />
        Every bite tells a story of freshness and health.
      </p>
    </div>
  </div>
</SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
  <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto px-4">
    <img
      data-aos="zoom-in-right"
      data-aos-delay="600"
      src="/drink4.png"
      alt="Refreshing Drink"
      className="w-full h-[500px] object-cover rounded shadow-lg hover:scale-105 transition-transform duration-500"
    />
    <div 
      data-aos="fade-left"
      data-aos-delay="800"
      className="text-left px-4 md:px-0 flex flex-col justify-center h-[500px] max-w-xl"
    >
      <p className="italic text-yellow-300 mb-2 tracking-wide">Recommendation</p>
      <h3 className="text-3xl font-extrabold my-3 text-white drop-shadow-md">
        Refreshing Delights
      </h3>
      <p className="text-md text-white leading-relaxed">
        Discover flavors beyond your imagination with our refreshing drinks, perfectly crafted to quench your thirst.
        <br />
        Every sip is a burst of freshness.
      </p>
    </div>
  </div>
</SwiperSlide>
      </Swiper>
    </div>
  );
}