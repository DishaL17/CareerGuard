import mongoose from 'mongoose'

const flagSchema = new mongoose.Schema(
  {
    start: Number,
    end: Number,
    reason: String,
    severity: String,
  },
  { _id: false },
)

const scanSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    score: { type: Number, required: true },
    flags: [flagSchema],
  },
  { timestamps: true },
)

export default mongoose.model('Scan', scanSchema)