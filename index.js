const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

require("./db"); // MongoDB Connection
const authRoutes = require("./routes/userRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const productRoutes = require("./routes/productRoutes");
const productCart = require("./routes/cartRoutes");

const app = express();

// ✅ Fix CORS
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // first change app url
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
// app.options('/*', cors());

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ uploads folder ko public access de diya
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api", authRoutes); // Register, Login, User APIs
app.use("/api", bannerRoutes); // Banner APIs
app.use("/api", productRoutes);
app.use("/api", productCart);

// Test Route
app.get("/", (req, res) => {
  res.send("Quiz App API is running...");
});

// Start Server
const PORT = 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
