import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    data: { type: Object, default: {} }
  },
  { timestamps: true }
);

export default mongoose.model('PortfolioContent', contentSchema);
