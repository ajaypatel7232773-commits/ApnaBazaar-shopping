const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/Product");

const products = [
  { name: "Bhoosad chess T-Shirt", price: 1099, category: "T-Shirts", tag: "Bestseller", image: "https://placehold.co/600x750/1a1a1a/ffffff?text=Chess+Tee" },
  { name: "Samay Raina Hoodie", price: 1799, category: "Hoodies", tag: "New", image: "https://placehold.co/600x750/333333/ffffff?text=Hoodie" },
  { name: "Samay ka Samay Cap", price: 599, category: "Accessories", image: "https://placehold.co/600x750/222222/ffffff?text=Cap" },
  { name: "Chess Legends Oversized Tee", price: 1199, category: "T-Shirts", tag: "New", image: "https://placehold.co/600x750/444444/ffffff?text=Oversized+Tee" },
  { name: "Rapid Rashid Mug", price: 449, category: "Accessories", image: "https://placehold.co/600x750/2a2a2a/ffffff?text=Mug" },
];

async function seedProducts() {
  await mongoose.connect(process.env.MONGO_URI);
  const existingProducts = await Product.countDocuments();

  if (existingProducts > 0) {
    console.log(`Seed skipped: ${existingProducts} products already exist.`);
    return;
  }

  await Product.insertMany(products);
  console.log(`${products.length} sample products daal diye!`);
}

seedProducts()
  .catch((err) => {
    console.error("Product seed failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());