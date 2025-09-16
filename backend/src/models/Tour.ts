// models/Tour.ts
import mongoose from "mongoose";
const StepSchema = new mongoose.Schema({
  type: { type: String, enum: ["image","video","screen"], required: true },
  src: { type: String, required: true }, // file URL
  title: String,
  description: String,
  order: Number,
  // hotspots: array of {x, y, width, height, text, shapeType}
  hotspots: [
    {
      x: Number, y: Number, w: Number, h: Number,
      text: String,
      style: Object
    }
  ],
  duration: Number // optional (for video)
});
const TourSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  slug: { type: String, unique: true },
  steps: [StepSchema],
  createdAt: { type: Date, default: Date.now },
  isPublished: { type: Boolean, default: false }
});
export const Tour = mongoose.model("Tour", TourSchema);
