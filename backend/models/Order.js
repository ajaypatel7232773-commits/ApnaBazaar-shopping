const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        qty: Number,
      },
    ],
    customer: {
      name: { type: String, required: true },
      firstName: String,
      lastName: String,
      country: { type: String, default: "India" },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      apartment: { type: String, default: "" },
      city: String,
      state: String,
      pinCode: String,
    },
    paymentMethod: { type: String, enum: ["cod", "upi", "card"], required: true },
    total: { type: Number, required: true },
    status: { type: String, enum: ["Processing", "Shipped", "Delivered"], default: "Processing" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);