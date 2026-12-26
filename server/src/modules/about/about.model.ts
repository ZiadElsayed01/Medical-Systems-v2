import mongoose, { Document, Schema } from "mongoose";

export interface IAbout extends Document {
  _id: mongoose.Types.ObjectId;
  Introduction: {
    title: string;
    subTitle: string;
    description: string;
  };
  about: string;
  managerMessage: string;
  createdAt: Date;
  updatedAt: Date;
}

const aboutSchema = new Schema<IAbout>(
  {
    Introduction: {
      title: { type: String, default: "", trim: true },
      subTitle: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
    },
    about: { type: String, default: "", trim: true },
    managerMessage: { type: String, default: "", trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const AboutModel =
  (mongoose.models.About as mongoose.Model<IAbout>) ||
  mongoose.model<IAbout>("About", aboutSchema);
