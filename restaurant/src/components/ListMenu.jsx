import React, { useState, useMemo } from "react";
import Header from "./Header";

const menuItems = [
  // Starters
  { name: "Bruschetta", price: "$8.99", image: "/photostarter1.jpg", category: "starters" },
  
  // Salads
  { name: "Caesar Salad", price: "$8.99", image: "/salad.jpg", category: "salad" },
  
  // Meat
  { name: "Beef Steak", price: "$18.99", image: "/meat.jpg", category: "meat" },
  
  // Sushi
  { name: "Salmon Nigiri", price: "$12.99", image: "/photosushi1.jpg", category: "sushi" },
  { name: "Tuna Maki", price: "$14.99", image: "/photosushi2.jpg", category: "sushi" },
  { name: "Dragon Roll", price: "$16.99", image: "/photosushi3.jpg", category: "sushi" },
  
  // Desserts
  { name: "Tiramisu", price: "$9.99", image: "/photodessert1.jpg", category: "dessert" },
  { name: "Cheesecake", price: "$8.99", image: "/photodessert2.jpg", category: "dessert" },
  { name: "Chocolate Mousse", price: "$10.99", image: "/photodessert3.jpg", category: "dessert" },
  { name: "Fruit Tart", price: "$7.99", image: "/photodessert4.jpg", category: "dessert" },
  
  // Drinks
  { name: "Fresh Juice", price: "$4.99", image: "/drink4.png", category: "drink" },
  { name: "Margherita Pizza", price: "$9.99", image: "/drink2.png", category: "drink" },
  { name: "Spaghetti Carbonara", price: "$12.5", image: "/drink3.png", category: "drink" },
];

export default function ListMenu() {
  const [currentPage, setCurrentPage] = useState(1);
  const [priceRange, setPriceRange] = useState(30);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Order number status in pop-up window
  const [orderCount, setOrderCount] = useState(1);

  const [customerInfo, setCustomerInfo] = useState({
    full_name: "",
    phone: "",
    email: "",
    order_type: "Home Delivery",
    delivery_address: "",
    payment_method: "Cash",
    additional_notes: ""
  });
  const [orderMessage, setOrderMessage] = useState("");

  const [showSuccess, setShowSuccess] = useState(false); // Order Success Window

  const itemsPerPage = 6;

  const filteredItems = useMemo(() => {
    return menuItems
      .filter((item) => {
        const priceNumber = parseFloat(item.price.replace("$", ""));
        if (priceNumber > priceRange) return false;
        if (!item.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        if (selectedCategory !== "All") {
          if (selectedCategory === item.category) return true;
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price") {
          return parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", ""));
        } else if (sortBy === "name") {
          return a.name.localeCompare(b.name);
        }
        return 0; 
      });
  }, [priceRange, selectedCategory, searchTerm, sortBy]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [priceRange, selectedCategory, searchTerm, sortBy]);


  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // // Default description for each item
  const descriptions = {
    "Bruschetta": "Toasted bread topped with fresh tomatoes, garlic, and basil.",
    "Caesar Salad": "Classic salad with romaine lettuce, parmesan, and croutons.",
    "Beef Steak": "Juicy grilled beef steak cooked to perfection.",
    "Salmon Nigiri": "Fresh salmon over seasoned rice.",
    "Tuna Maki": "Tuna roll with rice and seaweed.",
    "Dragon Roll": "Sushi roll with eel, cucumber, and avocado.",
    "Tiramisu": "Italian dessert with coffee-soaked ladyfingers and mascarpone.",
    "Cheesecake": "Creamy cheesecake with a graham cracker crust.",
    "Chocolate Mousse": "Rich chocolate mousse topped with whipped cream.",
    "Fruit Tart": "Tart filled with custard and fresh fruits.",
    "Fresh Juice": "Refreshing juice made from seasonal fruits.",
    "Margherita Pizza": "Classic pizza with tomato, mozzarella, and basil.",
    "Spaghetti Carbonara": "Pasta with creamy sauce, bacon, and parmesan."
  };

  // Calculate the total quantities in the basket
  const cartCount = cart.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen pt-20">
      <Header />

      <div className="flex max-w-7xl mx-auto">
        <div className="flex-1 p-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Knewave', cursive" }}>
              OUR MENU
            </h1>
            <div className="flex justify-center space-x-4">
              <div className="w-8 h-1 bg-white"></div>
              <div className="w-8 h-1 bg-white"></div>
              <div className="w-8 h-1 bg-white"></div>
            </div>
          </div>

          {/* Number of pages at the top*/}
          <div className="flex justify-center items-center mb-6">
            <div className="text-white text-lg font-semibold mr-4">
              Page {currentPage} / {totalPages}
            </div>
          </div>

          {/* Dropdown  */}
          <div className="flex justify-center mb-8">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-red-500 bg-transparent text-red-500 px-4 py-2 rounded"
             >
               <option value="latest" className="text-red-500">Sort by Latest</option>
               <option value="price" className="text-red-500">Sort by Price</option>
              <option value="name" className="text-red-500">Sort by Name</option>
             </select>
        </div>

          {/* gap */}
          <div className="grid grid-cols-2 gap-10">
            {currentItems.map((item, index) => (
              <button
                key={index}
                className="text-center focus:outline-none"
                onClick={() => {
                  setSelectedItem(item);
                  setModalOpen(true);
                }}
                style={{ background: "none", border: "none", padding: 0, margin: 0 }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-square object-cover rounded-lg mb-6 transition-transform duration-200 hover:scale-105"
                />
                <h3 className="text-lg font-semibold text-white mb-3">{item.name}</h3>
                <p className="text-white font-bold">{item.price}</p>
              </button>
            ))}
          </div>

          {/* Slider */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 mb-8">
              <div className="flex space-x-2">
                
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    currentPage === 1
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 hover:scale-105 hover:shadow-lg'
                  }`}
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Previous
                </button>

                {/* Page numbers */}
                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNumber = index + 1;
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                        currentPage === pageNumber
                          ? 'bg-gradient-to-r from-red-500 to-red-600 text-white scale-110 shadow-lg'
                          : 'bg-gray-700 text-white hover:from-red-500 hover:to-red-600 hover:scale-105 hover:shadow-lg'
                      }`}
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {pageNumber}
                    </button>
                  );
                })}


                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    currentPage === totalPages
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 hover:scale-105 hover:shadow-lg'
                  }`}
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="w-80 p-8">
        <div className="mb-8">
  <h3 className="text-red-500 font-semibold text-lg mb-4 italic">Price Range</h3>
  <div className="relative">
    <input
      type="range"
      min="0"
      max="30"
      value={priceRange}
      onChange={(e) => setPriceRange(e.target.value)}
      className="w-full h-2 bg-red-500 rounded-lg appearance-none cursor-pointer custom-range-thumb"
    />
    <div className="flex justify-between text-white text-sm mt-2">
      <span>Min: $0</span>
      <span>Max: ${priceRange}</span>
    </div>
  </div>
</div>

          <div className="mb-8">
  <h3 className="text-red-500 font-semibold text-lg mb-4">Categories</h3>
  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="w-full border border-red-500 bg-transparent text-white px-4 py-2 rounded"
  >
    <option className="text-red-500">All</option>
    <option className="text-red-500">Meat</option>
    <option className="text-red-500">Drink</option>
    <option className="text-red-500">Starters</option>
    <option className="text-red-500">Salad</option>
    <option className="text-red-500">Sushi</option>
    <option className="text-red-500">Dessert</option>
  </select>
</div>

          <div className="mb-8  ">
            <h3 className="text-red-500 font-semibold text-lg mb-4">Search</h3>
            <input
              type="text"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-red-500 bg-transparent text-white px-4 py-2 rounded placeholder-white"
            />
          </div>
        </div>
      </div>

      
      {modalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div
            className="bg-[#1a1a1a] rounded-3xl px-20 py-10 max-w-4xl w-full text-center border-2 border-red-500 relative"
            style={{ minHeight: "400px" }}
          >
            
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-8 text-red-500 text-3xl font-bold hover:text-red-700"
              aria-label="Close"
            >
              ×
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="w-[600px] h-[320px] object-cover rounded-2xl mx-auto mb-8"
              style={{ boxShadow: "0 0 40px #e11e1e88" }}
            />
            <h2 className="text-4xl font-extrabold text-white mb-4" style={{ letterSpacing: "2px" }}>
              {selectedItem.name}
            </h2>
            <p className="text-red-500 font-bold text-2xl mb-4">{selectedItem.price}</p>
            <p className="text-gray-300 mb-8 text-xl leading-relaxed" style={{ minHeight: "60px" }}>
              {descriptions[selectedItem.name] || "Delicious menu item."}
            </p>
              
            <div className="flex items-center justify-center mb-6">
              <button
                className="px-4 py-2 bg-gray-700 text-white rounded-l-lg text-xl font-bold"
                onClick={() => setOrderCount(orderCount > 1 ? orderCount - 1 : 1)}
              >-</button>
              <span className="px-6 py-2 bg-gray-800 text-white text-xl font-bold">{orderCount}</span>
              <button
                className="px-4 py-2 bg-gray-700 text-white rounded-r-lg text-xl font-bold"
                onClick={() => setOrderCount(orderCount + 1)}
              >+</button>
            </div>
            <button
              className="w-full py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-2xl font-bold text-2xl text-white transition-all duration-200"
              onClick={() => {
                // Check if the product is already in the cart
                const existingIndex = cart.findIndex(item => item.name === selectedItem.name);
                if (existingIndex !== -1) {
                  // If present, just increase the number.
                  const updatedCart = [...cart];
                  updatedCart[existingIndex].count += orderCount;
                  setCart(updatedCart);
                } else {
                  // If not present, add it with the required number.
                  setCart([...cart, { ...selectedItem, count: orderCount }]);
                }
                setModalOpen(false);
                setOrderCount(1); // Return the number to one after addition
              }}
            >
              Order Now
            </button>
          </div>
        </div>
      )}

      {/* basket window */}
{cartOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div className="bg-[#111] rounded-3xl p-10 max-w-3xl w-full text-center border-2 border-red-500 relative">
      <button
        onClick={() => setCartOpen(false)}
        className="absolute top-6 right-8 text-red-500 text-3xl font-bold hover:text-red-700"
        aria-label="Close"
      >
        ×
      </button>
      <h2 className="text-4xl font-extrabold text-white mb-8" style={{ letterSpacing: "2px" }}>
        Your Cart
      </h2>
      {cart.length === 0 ? (
        <p className="text-gray-300 text-2xl">Cart is empty.</p>
      ) : (
        <div>
          <div
            className="overflow-y-auto"
            style={{ maxHeight: "520px" }}
          >
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between bg-[#1a1a1a] rounded-2xl p-6 mb-6 border border-red-500">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl mr-6" />
                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                    <p className="text-red-400 font-bold text-lg mb-2">{item.price}</p>
                    <div className="flex items-center mb-2">
                      <span className="text-gray-300 font-semibold mr-2">Quantity:</span>
                      <span className="text-red-400 font-bold text-lg">{item.count}</span>
                    </div>
                    <div className="text-gray-300 font-semibold">
                      Total: ${(parseFloat(item.price.replace("$", "")) * item.count).toFixed(2)}
                    </div>
                  </div>
                </div>
                <button
                  className="ml-8 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold flex items-center"
                  onClick={() => {
                    const newCart = [...cart];
                    newCart.splice(idx, 1);
                    setCart(newCart);
                  }}
                >
                  <span className="mr-2">🗑️</span> Remove
                </button>
              </div>
            ))}
          </div>
          {/* Total */}
          <div className="bg-[#1a1a1a] rounded-2xl p-6 mt-6 border border-red-500 flex justify-between items-center">
            <span className="text-2xl font-bold text-white">Total Amount:</span>
            <span className="text-2xl font-bold text-red-400">
              ${cart.reduce((acc, item) => acc + parseFloat(item.price.replace("$", "")) * item.count, 0).toFixed(2)}
            </span>
          </div>
          {/* Buttons below the cart */}
          <div className="flex justify-between mt-8">
            <button
              className="px-6 py-3 bg-[#111] border border-red-500 text-white rounded-xl font-bold text-lg hover:bg-[#222]"
              onClick={() => setCartOpen(false)}
            >
              Continue Shopping
            </button>
            <button
              className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold text-lg hover:bg-red-600"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
)}

{/* Operation Success Window */}
{showSuccess && (
  <div className="fixed top-8 right-8 z-[100] bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg font-bold text-lg animate-bounce">
    ✅ Order placed successfully!
  </div>
)}

{/* Customer information window at checkout */}
{checkoutOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div className="bg-[#111] rounded-3xl p-10 max-w-3xl w-full border-2 border-red-500 relative">
      <button
        onClick={() => setCheckoutOpen(false)}
        className="absolute top-6 right-8 text-red-500 text-3xl font-bold hover:text-red-700"
        aria-label="Close"
      >
        ×
      </button>
      <h2 className="text-3xl font-extrabold text-white mb-8" style={{ letterSpacing: "2px" }}>
        Customer Information
      </h2>
      <form
        className="space-y-6"
        onSubmit={async (e) => {
          e.preventDefault();
          setOrderMessage("⏳ Sending...");
          try {
            const res = await fetch("http://localhost:5000/api/orders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...customerInfo, cart }),
            });
            const data = await res.json();
            if (res.ok) {
              setOrderMessage("");
              setCart([]);
              setCheckoutOpen(false);
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 3000); 
            } else {
              setOrderMessage("❌ Failed: " + (data.message || "Unknown error"));
            }
          } catch (err) {
            setOrderMessage("⚠️ Error connecting to server.");
          }
        }}
      >
        <div className="flex gap-6">
          <div className="flex-1">
            <label className="block text-gray-300 mb-2">Full Name</label>
            <input type="text" className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
              value={customerInfo.full_name}
              onChange={e => setCustomerInfo({ ...customerInfo, full_name: e.target.value })}
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-300 mb-2">Phone Number</label>
            <input type="text" className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
              value={customerInfo.phone}
              onChange={e => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
              required
            />
          </div>
        </div>
        <div className="flex gap-6">
          <div className="flex-1">
            <label className="block text-gray-300 mb-2">Email</label>
            <input type="email" className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
              value={customerInfo.email}
              onChange={e => setCustomerInfo({ ...customerInfo, email: e.target.value })}
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-300 mb-2">Order Type</label>
            <select className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
              value={customerInfo.order_type}
              onChange={e => setCustomerInfo({ ...customerInfo, order_type: e.target.value })}
            >
              <option>Home Delivery</option>
              <option>Take Away</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-gray-300 mb-2">Delivery Address</label>
          <input type="text" className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
            value={customerInfo.delivery_address}
            onChange={e => setCustomerInfo({ ...customerInfo, delivery_address: e.target.value })}
            required={customerInfo.order_type === "Home Delivery"}
          />
        </div>
        <div>
          <label className="block text-gray-300 mb-2">Payment Method</label>
          <select className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500"
            value={customerInfo.payment_method}
            onChange={e => setCustomerInfo({ ...customerInfo, payment_method: e.target.value })}
          >
            <option>Cash</option>
            <option>Card</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-300 mb-2">Additional Notes</label>
          <textarea className="w-full px-4 py-2 rounded bg-[#1a1a1a] text-white border border-red-500" rows={3}
            placeholder="Any special instructions or notes for your order"
            value={customerInfo.additional_notes}
            onChange={e => setCustomerInfo({ ...customerInfo, additional_notes: e.target.value })}
          />
        </div>
        {orderMessage && (
          <div className="text-center text-red-400 font-bold mt-4">{orderMessage}</div>
        )}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            className="px-6 py-3 bg-[#111] border border-red-500 text-white rounded-xl font-bold text-lg hover:bg-[#222]"
            onClick={() => {
              setCheckoutOpen(false);
              setCartOpen(true);
            }}
          >
            Back to Cart
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold text-lg hover:bg-red-600"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  </div>
)}


      {/* Cart button at the top left - moved down a bit */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed top-24 left-8 z-50 bg-transparent text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg text-2xl font-bold border border-red-500"
        title="Open Cart"
      >
        🛒
        {cartCount > 0 && (
          <span className="absolute top-2 left-2 bg-white text-red-500 rounded-full px-2 text-xs font-bold">{cartCount}</span>
        )}
      </button>
    </div>
  );
}
