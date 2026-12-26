import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  APP_BASE_URL: z.string().url().default("http://localhost:5000"),
  MONGODB_URI: z
    .string()
    .min(1, "MONGODB_URI is required")
    .default("mongodb://127.0.0.1:27017/medical-system"),
  JWT_SECRET: z
    .string()
    .min(16, "JWT_SECRET must be at least 16 characters")
    .default("medical_systems_dev_jwt_secret_key_change_in_prod_2026"),
  JWT_EXPIRES_IN: z.string().default("30d"),
  CORS_ORIGINS: z.string().default("*"),
  REQUEST_TIMEOUT_MS: z.coerce.number().int().positive().default(15000),
  UPLOAD_TIMEOUT_MS: z.coerce.number().int().positive().default(45000),
  DNS_SERVERS: z.string().optional().default(""),
  STORAGE_PROVIDER: z.enum(["auto", "cloudinary", "local"]).default("auto"),
  UPLOAD_DIR: z.string().default("./uploads"),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
  CLOUDINARY_API_KEY: z.string().optional().default(""),
  CLOUDINARY_API_SECRET: z.string().optional().default(""),
  CLOUDINARY_FOLDER: z.string().default("medical-systems"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "Invalid environment configuration:",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error("Invalid environment variables");
}

export const env = {
  ...parsed.data,
  isProd: parsed.data.NODE_ENV === "production",
  isTest: parsed.data.NODE_ENV === "test",
  isVercel: Boolean(process.env.VERCEL),
  hasCloudinary: Boolean(
    parsed.data.CLOUDINARY_CLOUD_NAME &&
      parsed.data.CLOUDINARY_API_KEY &&
      parsed.data.CLOUDINARY_API_SECRET,
  ),
  corsOriginsList:
    parsed.data.CORS_ORIGINS === "*"
      ? "*"
      : parsed.data.CORS_ORIGINS.split(",")
          .map((s) => s.trim())
          .filter(Boolean),
  dnsServersList: parsed.data.DNS_SERVERS.split(",")
    .map((s) => s.trim())
    .filter(Boolean),
} as const;
