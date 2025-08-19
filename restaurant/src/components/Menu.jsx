import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useNavigate } from "react-router-dom";


import "swiper/css";
import "swiper/css/navigation";

export default function Menu() {
  const navigate = useNavigate();
  const categories = [
    { name: "meat", image: "/cow.png" },
    { name: "salad", image: "/salad.png" },
    { name: "drink", image: "/icondrink.png" },
    { name: "sushi", image: "/sushi.png" },
    { name: "dessert", image: "/dessert.png" },
    { name: "starters", image: "/starters.png" },
  ];

  const menuData = {
    meat: [
      { name: "Tomahawk Steak", price: "85$", description: "Juicy bone-in ribeye grilled to perfection with garlic butter" },
      { name: "Beef Wellington", price: "95$", description: "Tenderloin wrapped in puff pastry with mushroom duxelles" },
      { name: "BBQ Short Ribs", price: "58$", description: "Slow-cooked beef ribs glazed in smoky barbecue sauce" },
      { name: "Rack of Lamb", price: "76$", description: "Herb-crusted lamb rack served with mint sauce" },
      { name: "Prime Rib Roast", price: "88$", description: "Roasted ribeye with au jus and creamy horseradish" },
      { name: "Filet Mignon", price: "72$", description: "Tender beef fillet with peppercorn sauce" },
      { name: "Braised Oxtail", price: "54$", description: "Rich and hearty slow-braised oxtail stew" },
      { name: "Veal Chops", price: "68$", description: "Grilled veal chops with rosemary and lemon" },
      { name: "T-Bone Steak", price: "82$", description: "Classic T-bone grilled and seasoned with sea salt" },
      { name: "Kobe Beef Sliders", price: "46$", description: "Mini burgers with premium Kobe beef and truffle mayo" },
    ],
    salad: [
      { name: "Caesar Salad", price: "28$", description: "Romaine, parmesan, croutons, Caesar dressing" },
      { name: "Greek Salad", price: "25$", description: "Tomato, cucumber, feta, olive oil" },
      { name: "Caprese Salad", price: "26$", description: "Fresh mozzarella, tomatoes, basil, balsamic glaze" },
      { name: "Quinoa Avocado Salad", price: "30$", description: "Quinoa, avocado, cherry tomatoes, lemon vinaigrette" },
      { name: "Nicoise Salad", price: "32$", description: "Tuna, potatoes, green beans, olives, eggs" },
      { name: "Mediterranean Chickpea Salad", price: "27$", description: "Chickpeas, cucumber, red onion, herbs, olive oil" },
      { name: "Spinach & Berry Salad", price: "29$", description: "Baby spinach, mixed berries, goat cheese, honey dressing" },
      { name: "Asian Sesame Chicken Salad", price: "31$", description: "Grilled chicken, cabbage, carrots, sesame dressing" },
      { name: "Avocado Kale Salad", price: "28$", description: "Kale, avocado, almonds, citrus vinaigrette" },
      { name: "Shrimp Mango Salad", price: "34$", description: "Grilled shrimp, fresh mango, mint, sweet chili dressing" },
    ],
    drink: [
      { name: "Fresh Orange Juice", price: "8$", description: "Freshly squeezed oranges, served chilled" },
      { name: "Iced Coffee", price: "7$", description: "Cold brewed coffee with ice and milk" },
      { name: "Mojito", price: "10$", description: "Mint leaves, lime, soda, and a hint of sugar" },
      { name: "Lemonade", price: "6$", description: "Fresh lemons, sugar, and sparkling water" },
      { name: "Green Smoothie", price: "9$", description: "Spinach, kale, green apple, and banana" },
      { name: "Strawberry Milkshake", price: "8$", description: "Fresh strawberries blended with milk and ice cream" },
      { name: "Espresso", price: "5$", description: "Strong Italian-style coffee shot" },
      { name: "Hot Chocolate", price: "7$", description: "Rich cocoa with whipped cream" },
      { name: "Iced Tea", price: "6$", description: "Cold brewed tea with lemon slices" },
      { name: "Pineapple Juice", price: "8$", description: "Fresh pineapple, blended and chilled" },
    ],
    sushi: [
      { name: "California Roll", price: "22$", description: "Crab stick, avocado, cucumber, wrapped in seaweed and rice" },
      { name: "Salmon Nigiri", price: "25$", description: "Fresh salmon slice over seasoned rice" },
      { name: "Tuna Sashimi", price: "28$", description: "Thinly sliced fresh tuna, served raw" },
      { name: "Spicy Tuna Roll", price: "26$", description: "Tuna, spicy mayo, cucumber, wrapped in rice and seaweed" },
      { name: "Dragon Roll", price: "30$", description: "Eel, cucumber, topped with avocado and unagi sauce" },
      { name: "Shrimp Tempura Roll", price: "24$", description: "Crispy shrimp tempura, avocado, cucumber" },
      { name: "Rainbow Roll", price: "32$", description: "California roll topped with assorted sashimi" },
      { name: "Vegetable Roll", price: "20$", description: "Avocado, cucumber, carrot, bell pepper" },
      { name: "Philadelphia Roll", price: "27$", description: "Salmon, cream cheese, cucumber" },
      { name: "Eel Nigiri", price: "29$", description: "Grilled eel over sushi rice, glazed with unagi sauce" },
    ],
    dessert: [
      { name: "Chocolate Cake", price: "20$", description: "Moist chocolate sponge layered with rich ganache" },
      { name: "Ice Cream Trio", price: "15$", description: "Vanilla, chocolate, and strawberry scoops" },
      { name: "Cheesecake", price: "22$", description: "Creamy New York style cheesecake with berry coulis" },
      { name: "Tiramisu", price: "24$", description: "Coffee-soaked ladyfingers layered with mascarpone cream" },
      { name: "Fruit Tart", price: "18$", description: "Crisp tart shell with vanilla custard and fresh fruits" },
      { name: "Molten Lava Cake", price: "25$", description: "Warm chocolate cake with gooey molten center" },
      { name: "Baklava", price: "20$", description: "Flaky pastry with honey and pistachios" },
      { name: "Panna Cotta", price: "21$", description: "Silky cream dessert with berry sauce" },
      { name: "Apple Pie", price: "19$", description: "Classic spiced apple pie with buttery crust" },
      { name: "Macarons", price: "16$", description: "Assorted French almond cookies" },
    ],
    starters: [
      { name: "Mozzarella Dippers", price: "27$", description: "Fried mozzarella sticks served with marinara sauce" },
      { name: "Onion Rings", price: "32$", description: "Golden fried onion rings with smoked aioli" },
      { name: "Garlic Bread", price: "22$", description: "Toasted baguette slices with garlic butter" },
      { name: "Bruschetta", price: "25$", description: "Tomato, basil, and olive oil on toasted bread" },
      { name: "Stuffed Mushrooms", price: "30$", description: "Mushrooms filled with cheese and herbs" },
      { name: "Mini Spring Rolls", price: "28$", description: "Vegetable spring rolls with sweet chili sauce" },
      { name: "Chicken Tenders", price: "35$", description: "Crispy chicken strips with honey mustard" },
      { name: "Caprese Salad Bites", price: "26$", description: "Mozzarella, cherry tomato & basil skewers" },
      { name: "Nachos", price: "33$", description: "Tortilla chips with cheese, salsa & guacamole" },
      { name: "Fried Calamari", price: "38$", description: "Crispy calamari with lemon aioli" },
    ],
  };

  const [selectedCategory, setSelectedCategory] = useState("meat");

  return (
    <div id="menu" className="bg-[#0f0f0f] text-white py-12 text-center">
      {/* Title */}
      <h2 className="text-4xl font-bold text-[#ffffff] mb-10" style={{ fontFamily: "'Knewave', cursive" }}>
        <span className="mx-4">~</span> Menu List <span className="mx-4">~</span>
      </h2>

      {/* Category Slider */}
      <div className="bg-[#0f0f0f] max-w-6xl mx-auto px-4 relative mt-13">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={4}
          loop={true}
          navigation
          className="menu-swiper "
        >
          {categories.map((item, idx) => (
            <SwiperSlide key={idx}>
              <button
              
                onClick={() => setSelectedCategory(item.name)}
                className={` bg-[#0f0f0f]  rounded-lg p-4 w-full  ${
                  selectedCategory === item.name ? "border border-red-600" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className={`w-16 h-16 mx-auto mb-2 transition duration-300 ${
                    selectedCategory === item.name ? "filter-red" : ""
                  }`}
                />
                <p className="text-white text-lg capitalize ">{item.name}</p>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="bg-[#0f0f0f] max-w-6xl mx-auto mt-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
  {menuData[selectedCategory]?.map((item, index) => (
    <div
      key={index}
      data-aos="zoom-in"
      data-aos-delay={400 + (index * 50)}
      className="bg-[#111111] border border-red-500 rounded-lg p-5 flex flex-col justify-between hover:scale-[1.02] transition duration-300"
    >
      {/* Adresse */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-white hover:text-red-400 transition-colors duration-300">{item.name}</h3>
        <span className="text-lg font-bold text-red-500 hover:scale-110 transition-transform duration-300">{item.price}</span>
      </div>
      {/* description */}
      <p className="text-sm text-gray-400 hover:text-gray-300 transition-colors duration-300">{item.description}</p>
    </div>
    
  ))}
</div>
        <button
            onClick={() => navigate("/ListMenu")}
            className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl font-semibold text-lg tracking-wide rounded-lg shadow-lg mt-8"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            List menu →
          </button>
    </div>
  );
}
