const mongoose = require("mongoose");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cityRegex = /^[A-Za-z ]+$/;
const zipRegex = /^\d{5}-\d{4}$/;
const phoneRegex = /^\d-\d{3}-\d{3}-\d{4}$/;

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username is required"],
      minlength: [4, "username must be at least 4 characters"],
      maxlength: [100, "username must be at most 100 characters"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "email is required"],
      lowercase: true,
      trim: true,
      unique: true,
      match: [emailRegex, "email must be a valid email address"],
    },

    city: {
      type: String,
      required: [true, "city is required"],
      trim: true,
      match: [cityRegex, "city must contain only alphabets and spaces"],
    },

    website: {
      type: String,
      required: [true, "website is required"],
      trim: true,
      validate: {
        validator: function (v) {
          try {
            const u = new URL(v);
            return u.protocol === "http:" || u.protocol === "https:";
          } catch {
            return false;
          }
        },
        message: "website must be a valid URL starting with http or https",
      },
    },

    zipcode: {
      type: String,
      required: [true, "zipcode is required"],
      match: [zipRegex, "zipcode must match format 12345-1234"],
    },

    phone: {
      type: String,
      required: [true, "phone is required"],
      match: [phoneRegex, "phone must match format 1-123-123-1234"],
    },
  },
  { timestamps: true }
);


module.exports = mongoose.model("User", userSchema);
