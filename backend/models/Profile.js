const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    profileKey: { type: String, required: true, unique: true, default: "demo" },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
