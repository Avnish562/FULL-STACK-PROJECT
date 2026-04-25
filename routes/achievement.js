const express = require("express");
const router = express.Router();
const Achievement = require("../models/Achievement");
const auth = require("../middleware/auth");

const upload = require("../middleware/upload");

// Upload with file
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const newItem = new Achievement({
      studentId: req.user.id,
      title: req.body.title,
      description: req.body.description,
      type: req.body.type,
      fileUrl: req.file ? req.file.path : null
    });

    await newItem.save();

    res.json("Uploaded with file");

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// Get my portfolio
router.get("/my", auth, async (req, res) => {
  const data = await Achievement.find({ studentId: req.user.id });
  res.json(data);
});

// Get all pending achievements (mentor only)
router.get("/pending", auth, async (req, res) => {
  if (req.user.role !== "mentor") {
    return res.status(403).json("Access denied");
  }

  const data = await Achievement.find({ status: "pending" });
  res.json(data);
});

// Get all verified achievements (for employers)
router.get("/verified", auth, async (req, res) => {
  if (req.user.role !== "employer") {
    return res.status(403).json("Access denied");
  }

  const data = await Achievement.find({ status: "approved" })
    .populate("studentId", "name email");

  res.json(data);
});

// Get full portfolio of a student (for employer)
router.get("/portfolio/:studentId", auth, async (req, res) => {
  if (req.user.role !== "employer") {
    return res.status(403).json("Access denied");
  }

  try {
    const data = await Achievement.find({
      studentId: req.params.studentId,
      status: "approved"
    }).populate("studentId", "name email");

    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


module.exports = router;

//verify achievement (mentor only)

router.post("/verify/:id", auth, async (req, res) => {
  if (req.user.role !== "mentor") {
    return res.status(403).json("Access denied");
  }

  const { status } = req.body; // approved or rejected

  await Achievement.findByIdAndUpdate(req.params.id, {
    status,
    verifiedBy: req.user.id
  });

  res.json("Updated");
});