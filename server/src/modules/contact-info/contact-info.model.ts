import mongoose, { Document, Schema } from "mongoose";

export interface IContactInfo extends Document {
  _id: mongoose.Types.ObjectId;
  address: string;
  lan: string;
  lat: string;
  email: string;
  fax: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
}

const contactInfoSchema = new Schema<IContactInfo>(
  {
    address: { type: String, required: true, trim: true },
    lan: { type: String, default: "", trim: true },
    lat: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    fax: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const ContactInfoModel =
  (mongoose.models.ContactInfo as mongoose.Model<IContactInfo>) ||
  mongoose.model<IContactInfo>("ContactInfo", contactInfoSchema);
