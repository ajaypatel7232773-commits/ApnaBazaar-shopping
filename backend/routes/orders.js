const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");

// POST /api/orders — checkout se order create
router.post("/", async (req, res) => {
  try {
    const { items, customer, paymentMethod } = req.body;

    if (
      !items?.length ||
      !customer?.name ||
      !customer?.phone ||
      !customer?.address ||
      !customer?.city ||
      !customer?.state ||
      !customer?.pinCode
    ) {
      return res.status(400).json({ error: "Items aur complete delivery details zaroori hain" });
    }

    // Stock check + total calculate (DB price se, client pe bharosa nahi)
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ error: `"${item.name}" nahi mila` });
      if (product.stock < item.qty) {
        return res.status(400).json({ error: `"${product.name}" ka stock kam hai` });
      }
      total += product.price * item.qty;

      // Stock kam karo
      product.stock -= item.qty;
      await product.save();
    }

    const order = await Order.create({
      orderId: "#ORD-" + Math.floor(1000 + Math.random() * 9000),
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        qty: i.qty,
      })),
      customer,
      paymentMethod,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders — saare orders (profile page ke liye)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:orderId — single order track karo
router.get("/:orderId", async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: "Order nahi mila" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;