require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const usersRoute = require("./routes/users");

const app = express();
app.use(express.json());

app.use("/users", usersRoute);

app.get("/", (req, res) => res.send("Lab 04 - Users API running"));

const PORT = process.env.PORT || 8081;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
