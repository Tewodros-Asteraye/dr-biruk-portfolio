import mongoose, { Schema, type Model } from 'mongoose';

export interface PortfolioProfileRecord {
  key: string;
  data: unknown;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PortfolioItemRecord {
  section: string;
  order: number;
  data: unknown;
  createdAt?: Date;
  updatedAt?: Date;
}

const profileSchema = new Schema<PortfolioProfileRecord>(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

const portfolioItemSchema = new Schema<PortfolioItemRecord>(
  {
    section: { type: String, required: true, index: true },
    order: { type: Number, required: true, default: 0 },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export const ProfileModel: Model<PortfolioProfileRecord> = mongoose.models.PortfolioProfile
  ? mongoose.models.PortfolioProfile as Model<PortfolioProfileRecord>
  : mongoose.model<PortfolioProfileRecord>('PortfolioProfile', profileSchema);
export const PortfolioItemModel: Model<PortfolioItemRecord> = mongoose.models.PortfolioItem
  ? mongoose.models.PortfolioItem as Model<PortfolioItemRecord>
  : mongoose.model<PortfolioItemRecord>('PortfolioItem', portfolioItemSchema);
