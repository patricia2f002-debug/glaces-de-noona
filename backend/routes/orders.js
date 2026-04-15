const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  try {
    const { items, deliveryType, deliveryAddress, deliveryFee, subtotal, total } = req.body;

    const order = await Order.create({
      user: req.user._id,
      items,
      deliveryType,
      deliveryAddress,
      deliveryFee,
      subtotal,
      total
    });

    await User.findByIdAndUpdate(req.user._id, {
      $push: { orders: order._id }
    });

    await order.populate('user', 'username email phone');

    res.status(201).json({
      success: true,
      order
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;
