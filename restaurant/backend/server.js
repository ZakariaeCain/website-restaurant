// Import libraries
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "restaurante"
});

// Check the connection
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection error:", err);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

// 🔹 Add a new booking with customer data
app.post("/api/bookings", (req, res) => {
  const { name, email, phone, date, time, guests, requests, address } = req.body;

  // Convert guests to a number
  let number_of_people = 1;
  if (guests) {
    if (guests === "1 Person") number_of_people = 1;
    else if (guests === "2 People") number_of_people = 2;
    else if (guests === "3 People") number_of_people = 3;
    else if (guests === "4 People") number_of_people = 4;
    else if (guests === "5+") number_of_people = 5;
  }

  // Merge date and time into a single datetime format
  const reservation_time = `${date} ${time}`;

  // 1. Insert booking data
  const reservationSql = "INSERT INTO reservations (reservation_time, number_of_people, table_id, requests) VALUES (?, ?, ?, ?)";
  db.query(
    reservationSql,
    [reservation_time, number_of_people, null, requests || 'pending'],
    (err, reservationResult) => {
      if (err) {
        console.error("❌ Error adding booking:", err.sqlMessage);
        res.status(500).json({ message: "Failed to add booking", error: err.sqlMessage });
        return;
      }

      const reservationId = reservationResult.insertId;

      // 2. Insert customer data
      const customerSql = "INSERT INTO customers (full_name, email, phone, address, reservation_id) VALUES (?, ?, ?, ?, ?)";
      db.query(
        customerSql,
        [name, email, phone, address && address.trim() !== '' ? address : 'Unknown', reservationId],
        (err, customerResult) => {
          if (err) {
            console.error("❌ Error adding customer:", err.sqlMessage);
            res.status(500).json({ message: "Failed to add customer data", error: err.sqlMessage });
            return;
          }

          res.json({
            message: "✅ Booking and customer registration successful",
            reservation_id: reservationId,
            customer_id: customerResult.insertId
          });
        }
      );
    }
  );

  console.log("📌 Data sent:", { name, email, phone, address, date, time, guests, requests });
});

// 🔹 Add a new order
app.post("/api/orders", (req, res) => {
  const { full_name, email, phone, address, order_type, delivery_address, payment_method, additional_notes, cart } = req.body;

  // 1. Add customer
  const customerSql = "INSERT INTO customers (full_name, email, phone, address) VALUES (?, ?, ?, ?)";
  db.query(customerSql, [full_name, email, phone, address], (err, customerResult) => {
    if (err) {
      console.error("❌ Error adding customer:", err);
      return res.status(500).json({ message: "Failed to add customer", error: err });
    }
    const customer_id = customerResult.insertId;

    // 2. Add order
    const total_price = cart.reduce((acc, item) => acc + parseFloat(item.price.replace("$", "")) * item.count, 0);
    const orderSql = "INSERT INTO orders (customer_id, delivery_address, order_type, total_price) VALUES (?, ?, ?, ?)";
    db.query(orderSql, [customer_id, delivery_address, order_type, total_price], (err, orderResult) => {
      if (err) {
        console.error("❌ Error adding order:", err);
        return res.status(500).json({ message: "Failed to add order", error: err });
      }
      const order_id = orderResult.insertId;

      // 3. Add order items
      const itemsSql = "INSERT INTO order_items (order_id, product_name, quantity, additional) VALUES ?";
      const itemsValues = cart.map(item => [
        order_id,
        item.name,
        item.count,
        additional_notes || ""
      ]);
      db.query(itemsSql, [itemsValues], (err) => {
        if (err) {
          console.error("❌ Error adding order items:", err);
          return res.status(500).json({ message: "Failed to add order items", error: err });
        }
        res.json({ message: "✅ Order registered successfully", order_id });
      });
    });
  });
});

// 🔹 Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
