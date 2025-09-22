// routes/upload.ts
import express from "express";
import multer from "multer";
import { uploadToCloudinary } from "../utils/cloudinary"; // 👈 import here

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/image", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const url = await uploadToCloudinary(req.file.buffer, "image");
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: "Image upload failed", details: err });
  }
});

router.post("/video", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const url = await uploadToCloudinary(req.file.buffer, "video");
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: "Video upload failed", details: err });
  }
});

export default router;
    