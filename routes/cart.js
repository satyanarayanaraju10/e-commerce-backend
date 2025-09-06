const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get current user's cart
router.get('/', auth, async (req, res) => {
    const user = await User.findById(req.user.id);
    res.json(user.cart);
});

// Add item to cart
router.post('/add', auth, async (req, res) => {
    const {itemId, quantity} = req.body;
    const user = await User.findById(req.user.id);
    const index = user.cart.findIndex(i => i.itemId === itemId);
    if(index > -1) user.cart[index].quantity += quantity;
    else user.cart.push({itemId, quantity});
    await user.save();
    res.json(user.cart);
});

// Remove item from cart
router.post('/remove', auth, async (req, res) => {
    const {itemId} = req.body;
    const user = await User.findById(req.user.id);
    user.cart = user.cart.filter(i => i.itemId !== itemId);
    await user.save();
    res.json(user.cart);
});

module.exports = router;
