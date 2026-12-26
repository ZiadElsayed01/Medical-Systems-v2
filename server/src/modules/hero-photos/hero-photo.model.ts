import mongoose, { Document, Schema } from "mongoose";
import type { HeroMediaType } from "../../types/contracts";

export interface IHeroPhoto extends Document {
  _id: mongoose.Types.ObjectId;
  photoUrl: string;
  publicId?: string;
  mediaType: HeroMediaType;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const heroPhotoSchema = new Schema<IHeroPhoto>(
  {
    photoUrl: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      trim: true,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

heroPhotoSchema.index({ order: 1, createdAt: 1 });

export const HeroPhotoModel =
  (mongoose.models.HeroPhoto as mongoose.Model<IHeroPhoto>) ||
  mongoose.model<IHeroPhoto>("HeroPhoto", heroPhotoSchema);
