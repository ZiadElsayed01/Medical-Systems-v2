import mongoose from "mongoose";
import { connectDatabase, disconnectDatabase } from "../config/database";
import { AboutModel } from "../modules/about/about.model";
import { hashPassword } from "../modules/auth/auth.service";
import { UserModel } from "../modules/auth/user.model";
import { CompanyModel } from "../modules/companies/company.model";
import { ContactInfoModel } from "../modules/contact-info/contact-info.model";
import { HeroPhotoModel } from "../modules/hero-photos/hero-photo.model";
import { ProductModel } from "../modules/products/product.model";
import { slugify } from "../utils/pagination";
import {
  seedAboutData,
  seedContactInfoData,
  seedHeroPhotosData,
} from "./data/cms.data";
import { seedCompaniesData } from "./data/companies.data";
import { seedProductsData } from "./data/products.data";
import { seedUsersData } from "./data/users.data";

async function seedDatabase(reset = false) {
  await connectDatabase();
  console.log(`[Seed] Connected to MongoDB (reset=${reset})`);

  if (reset) {
    await Promise.all([
      UserModel.deleteMany({}),
      CompanyModel.deleteMany({}),
      ProductModel.deleteMany({}),
      HeroPhotoModel.deleteMany({}),
      AboutModel.deleteMany({}),
      ContactInfoModel.deleteMany({}),
    ]);
    console.log("[Seed] Cleared existing collections");
  }

  // 1. Seed Users
  const userCount = await UserModel.countDocuments();
  if (userCount === 0) {
    const usersToInsert = await Promise.all(
      seedUsersData.map(async (u) => ({
        email: u.email.toLowerCase(),
        password: await hashPassword(u.password),
        role: u.role,
        isActive: true,
      })),
    );
    await UserModel.insertMany(usersToInsert);
    console.log(`[Seed] Inserted ${usersToInsert.length} users (admin@medical-system.com / Admin_123)`);
  } else {
    console.log(`[Seed] Skipped users (${userCount} already exist)`);
  }

  // 2. Seed Companies
  let companyMap = new Map<string, { id: mongoose.Types.ObjectId; name: string }>();
  const existingCompanies = await CompanyModel.find().lean();
  if (existingCompanies.length === 0) {
    const companiesToInsert = seedCompaniesData.map((c) => ({
      name: c.name,
      slug: slugify(c.name),
      description: c.description,
      logoUrl: c.logoUrl,
    }));
    const createdCompanies = await CompanyModel.insertMany(companiesToInsert);
    for (const c of createdCompanies) {
      companyMap.set(c.name, { id: c._id, name: c.name });
    }
    console.log(`[Seed] Inserted ${createdCompanies.length} medical partner companies`);
  } else {
    for (const c of existingCompanies) {
      companyMap.set(c.name, { id: c._id, name: c.name });
    }
    console.log(`[Seed] Skipped companies (${existingCompanies.length} already exist)`);
  }

  // 3. Seed Products
  const productCount = await ProductModel.countDocuments();
  if (productCount === 0) {
    const productsToInsert = seedProductsData
      .map((p) => {
        const company = companyMap.get(p.companyName);
        if (!company) return null;
        return {
          name: p.name,
          slug: slugify(p.name),
          quickOverview: p.quickOverview,
          description: p.description,
          features: p.features,
          equipmentComponents: p.equipmentComponents,
          options: p.options,
          applications: p.applications,
          specificationImageUrl: p.specificationImageUrl,
          isBestSeller: p.isBestSeller,
          productStatus: p.productStatus,
          companyId: company.id,
          companyName: company.name,
          moreViews: p.images.map((imageUrl) => ({
            _id: new mongoose.Types.ObjectId(),
            imageUrl,
            createdAt: new Date(),
          })),
          productFiles: p.brochures.map((b) => ({
            _id: new mongoose.Types.ObjectId(),
            name: b.name,
            fileUrl: b.fileUrl,
            createdAt: new Date(),
          })),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    await ProductModel.insertMany(productsToInsert);
    console.log(`[Seed] Inserted ${productsToInsert.length} medical equipment products`);
  } else {
    console.log(`[Seed] Skipped products (${productCount} already exist)`);
  }

  // 4. Seed Hero Photos
  const heroCount = await HeroPhotoModel.countDocuments();
  if (heroCount === 0) {
    await HeroPhotoModel.insertMany(seedHeroPhotosData);
    console.log(`[Seed] Inserted ${seedHeroPhotosData.length} hero media slides`);
  } else {
    console.log(`[Seed] Skipped hero photos (${heroCount} already exist)`);
  }

  // 5. Seed About
  const aboutCount = await AboutModel.countDocuments();
  if (aboutCount === 0) {
    await AboutModel.create(seedAboutData);
    console.log("[Seed] Inserted About singleton record");
  } else {
    console.log(`[Seed] Skipped About (${aboutCount} already exist)`);
  }

  // 6. Seed Contact Info
  const contactCount = await ContactInfoModel.countDocuments();
  if (contactCount === 0) {
    await ContactInfoModel.create(seedContactInfoData);
    console.log("[Seed] Inserted ContactInfo singleton record");
  } else {
    console.log(`[Seed] Skipped ContactInfo (${contactCount} already exist)`);
  }

  await disconnectDatabase();
  console.log("[Seed] Completed successfully!");
}

const isReset = process.argv.includes("--reset");
void seedDatabase(isReset).catch(async (err) => {
  console.error("[Seed] Error:", err);
  await disconnectDatabase();
  process.exit(1);
});
