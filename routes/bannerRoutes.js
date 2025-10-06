const fs = require("fs");
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Banner = require("../model/Banner");

// ---- Multer Config ----
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/banners/"); // ✅ ek new folder only banners ke liye
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ---- API 1: Upload Banner ----
router.post("/upload-banner", upload.single("banner"), async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Banner image is required" });
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/banners/${
      req.file.filename
    }`;

    const banner = new Banner({ imageUrl });
    await banner.save();

    res.status(201).json({
      success: true,
      message: "Banner uploaded successfully",
      banner,
    });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
});

// ---- API 2: Get All Banners ----
router.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({ success: true, banners });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: err.message });
  }
});

router.delete("/banner/:id", async (req, res) => {
  try {
    const bannerId = req.params.id;

    // Find banner by ID
    const banner = await Banner.findById(bannerId);
    if (!banner) {
      return res
        .status(404)
        .json({ success: false, message: "Banner not found" });
    }

    // Delete file from server
    const filePath = path.join(
      __dirname,
      "../",
      banner.imageUrl.replace(`${req.protocol}://${req.get("host")}/`, "")
    );
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath); // delete file
    }

    // Delete from DB
    await Banner.findByIdAndDelete(bannerId);

    res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});
module.exports = router;
