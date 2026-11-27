const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true, enum: ["T-Shirts", "Hoodies", "Accessories"] },
    tag: { type: String, enum: ["New", "Bestseller", null], default: null },
    image: { type: String, required: true },
    stock: { type: Number, default: 10 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);