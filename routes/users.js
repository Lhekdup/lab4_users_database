const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/", async (req, res) => {
  try {
    const created = await User.create(req.body);
    return res.status(201).json({
      message: "User created successfully",
      user: created,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Validation error",
        errors: {
          email: "email must be unique (this email already exists)",
        },
      });
    }

    if (err.name === "ValidationError") {
      const errors = {};
      for (const key of Object.keys(err.errors)) {
        errors[key] = err.errors[key].message;
      }
      return res.status(400).json({
        message: "Validation error",
        errors,
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
});

module.exports = router;
