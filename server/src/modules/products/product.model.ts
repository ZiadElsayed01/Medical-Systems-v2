import mongoose, { Document, Schema } from "mongoose";
import type { ProductStatus } from "../../types/contracts";

export interface IProductImageSubdoc {
  _id: mongoose.Types.ObjectId;
  imageUrl: string;
  publicId?: string;
  createdAt: Date;
}

export interface IProductFileSubdoc {
  _id: mongoose.Types.ObjectId;
  name: string;
  fileUrl: string;
  publicId?: string;
  fileSize?: number;
  createdAt: Date;
}

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  features: string;
  equipmentComponents?: string;
  options?: string;
  applications?: string;
  specificationImageUrl?: string;
  specificationImagePublicId?: string;
  quickOverview: string;
  description: string;
  isBestSeller: boolean;
  productStatus: ProductStatus;
  companyId: mongoose.Types.ObjectId;
  companyName: string;
  moreViews: IProductImageSubdoc[];
  productFiles: IProductFileSubdoc[];
  createdAt: Date;
  updatedAt: Date;
}

const productImageSubSchema = new Schema<IProductImageSubdoc>(
  {
    imageUrl: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true, versionKey: false },
);

const productFileSubSchema = new Schema<IProductFileSubdoc>(
  {
    name: { type: String, required: true, trim: true },
    fileUrl: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
    fileSize: { type: Number },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true, versionKey: false },
);

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    features: { type: String, default: "", trim: true },
    equipmentComponents: { type: String, default: "", trim: true },
    options: { type: String, default: "", trim: true },
    applications: { type: String, default: "", trim: true },
    specificationImageUrl: { type: String, trim: true },
    specificationImagePublicId: { type: String, trim: true },
    quickOverview: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    isBestSeller: { type: Boolean, default: false, index: true },
    productStatus: {
      type: String,
      enum: ["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"],
      default: "AVAILABLE",
      index: true,
    },
    companyId: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      index: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    moreViews: {
      type: [productImageSubSchema],
      default: [],
    },
    productFiles: {
      type: [productFileSubSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

productSchema.index({ companyId: 1, createdAt: -1 });
productSchema.index({ companyName: 1, createdAt: -1 });
productSchema.index({ isBestSeller: 1, createdAt: -1 });
productSchema.index({ productStatus: 1, createdAt: -1 });
productSchema.index({ "moreViews._id": 1 });
productSchema.index({ "productFiles._id": 1 });
productSchema.index({
  name: "text",
  quickOverview: "text",
  applications: "text",
  companyName: "text",
});

export const ProductModel =
  (mongoose.models.Product as mongoose.Model<IProduct>) ||
  mongoose.model<IProduct>("Product", productSchema);
