import mongoose, { Schema } from 'mongoose';

const profileSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

const portfolioItemSchema = new Schema(
  {
    section: { type: String, required: true, index: true },
    order: { type: Number, required: true, default: 0 },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export const ProfileModel = mongoose.models.PortfolioProfile
  ?? mongoose.model('PortfolioProfile', profileSchema);
export const PortfolioItemModel = mongoose.models.PortfolioItem
  ?? mongoose.model('PortfolioItem', portfolioItemSchema);
