// routes/upload.ts
import express from "express";
import multer from "multer";
const router = express.Router();
const storage = multer.memoryStorage(); // for direct S3/Cloudinary upload
const upload = multer({ storage });

router.post("/image", upload.single("file"), async (req, res) => {
  // send req.file.buffer to Cloudinary or S3, return URL
  // pseudo:
  const url = await uploadToCloudinary(req.file.buffer, "image");
  res.json({ url });
});

router.post("/video", upload.single("file"), async (req, res) => {
  const url = await uploadToCloudinary(req.file.buffer, "video");
  res.json({ url });
});

export default router;

