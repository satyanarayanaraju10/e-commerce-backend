const express = require("express");
const router = express.Router();

const items = [
  { id: 1, name: "Laptop", price: 500 },
  { id: 2, name: "Phone", price: 300 },
  { id: 3, name: "Headphones", price: 50 },
  { id: 4, name: "Keyboard", price: 40 },
  { id: 5, name: "Mouse", price: 20 },
];

router.get("/", (req, res) => {
  res.json(items);
});

module.exports = router;
