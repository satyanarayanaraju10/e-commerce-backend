const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoute = require("./routes/auth");
const itemsRoute = require("./routes/items");

app.use("/api/auth", authRoute);
app.use("/api/items", itemsRoute);

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working fine!" });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
