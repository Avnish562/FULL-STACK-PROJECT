const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  title: String,
  description: String,
  type: String,
  fileUrl: String,
  status: {
    type: String,
    default: "pending"
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  }
});

module.exports = mongoose.model("Achievement", achievementSchema);