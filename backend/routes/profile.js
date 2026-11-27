const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

router.get("/", async (req, res) => {
  try {
    const profile = await Profile.findOne({ profileKey: "demo" });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/", async (req, res) => {
  const { name, email, phone, address } = req.body;

  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ error: "Name aur email zaroori hain" });
  }

  try {
    const profile = await Profile.findOneAndUpdate(
      { profileKey: "demo" },
      {
        $set: {
          name: name.trim(),
          email: email.trim(),
          phone: typeof phone === "string" ? phone.trim() : "",
          address: typeof address === "string" ? address.trim() : "",
        },
      },
      { returnDocument: "after", upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
