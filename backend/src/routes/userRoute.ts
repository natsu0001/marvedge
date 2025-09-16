import express from "express";
import { verifyToken } from "../middlewares/authMiddleware";
import { User } from "../models/user";

const router = express.Router();

router.get("/profile", verifyToken, async (req, res) => {
  try {
    // @ts-ignore
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

export default router;
