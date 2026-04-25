const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["student", "mentor", "employer"]
  }
});

module.exports = mongoose.model("User", userSchema);