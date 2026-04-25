require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

app.use(cors({
  origin: "*"
}));


const app = express();
app.use(express.json());

//update the code to use the auth routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const achievementRoutes = require("./routes/achievement");
app.use("/api/achievements", achievementRoutes);

// Serve uploaded files
app.use("/uploads", express.static("uploads"));


// Test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});