import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import request from "supertest";
import { app } from "../src/app";
import { connectDatabase, disconnectDatabase } from "../src/config/database";
import { signAuthToken } from "../src/modules/auth/auth.service";

describe("Medical Systems API — Full Integration Suite", () => {
  let adminToken = "";
  let userToken = "";
  let createdCompanyId = "";
  let createdProductId = "";
  let createdImageId = "";
  let createdFileId = "";
  let createdHeroId = "";

  before(async () => {
    await connectDatabase();
    adminToken = signAuthToken({
      sub: "507f1f77bcf86cd799439011",
      email: "admin@medical-system.com",
      role: "ADMIN",
    });
    userToken = signAuthToken({
      sub: "507f1f77bcf86cd799439012",
      email: "viewer@medical-system.com",
      role: "USER",
    });
  });

  after(async () => {
    if (createdHeroId) {
      await request(app)
        .delete(`/api/v1/hero-photos/${createdHeroId}`)
        .set("Authorization", `Bearer ${adminToken}`);
    }
    if (createdCompanyId) {
      await request(app)
        .delete(`/api/v1/companies/${createdCompanyId}`)
        .set("Authorization", `Bearer ${adminToken}`);
    }
    await disconnectDatabase();
  });

  it("GET /api/health returns healthy status and X-Request-Id header", async () => {
    const res = await request(app).get("/api/health");
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.database.connected, true);
    assert.ok(res.headers["x-request-id"]);
  });

  it("POST /api/v1/auth/login succeeds with seeded admin credentials", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: "admin@medical-system.com",
      password: "Admin_123",
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.role, "ADMIN");
    assert.ok(res.body.data.token);
    adminToken = res.body.data.token;
  });

  it("GET /api/v1/auth/me returns authenticated admin profile", async () => {
    const res = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${adminToken}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.data.email, "admin@medical-system.com");
    assert.equal(res.body.data.role, "ADMIN");
  });

  it("RBAC blocks non-admin USER from mutating protected endpoints", async () => {
    const res = await request(app)
      .post("/api/v1/products")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        name: "Unauthorized Device",
        quickOverview: "Q",
        description: "D",
        companyId: "507f1f77bcf86cd799439011",
      });
    assert.equal(res.status, 403);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, "FORBIDDEN");
  });

  it("GET /api/v1/stats returns seeded medical dataset totals", async () => {
    const res = await request(app).get("/api/v1/stats");
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.totalProducts >= 40);
    assert.ok(res.body.data.totalCompanies >= 8);
    assert.ok(res.body.data.totalBestSellers >= 10);
    assert.ok(res.body.data.totalHeroMedia >= 5);
  });

  it("GET /api/v1/products supports server-side pagination, search, companyName, and isBestSeller", async () => {
    const pageRes = await request(app).get("/api/v1/products?page=1&limit=9");
    assert.equal(pageRes.status, 200);
    assert.equal(pageRes.body.data.length, 9);
    assert.equal(pageRes.body.meta.page, 1);
    assert.equal(pageRes.body.meta.limit, 9);
    assert.equal(pageRes.body.meta.hasNextPage, true);

    const searchRes = await request(app).get("/api/v1/products?search=MRI");
    assert.equal(searchRes.status, 200);
    assert.ok(searchRes.body.data.length >= 1);

    const bestRes = await request(app).get("/api/v1/products?isBestSeller=true");
    assert.equal(bestRes.status, 200);
    assert.ok(bestRes.body.data.every((p: { isBestSeller: boolean }) => p.isBestSeller));
  });

  it("Full Company -> Product -> Spec Image -> Gallery Image -> PDF Brochure -> Rename Sync -> Cascade Delete lifecycle", async () => {
    const comp = await request(app)
      .post("/api/v1/companies")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("name", "Integration Test Medical")
      .field("description", "Automated E2E test supplier")
      .attach("logo", Buffer.from([137, 80, 78, 71]), {
        filename: "logo.png",
        contentType: "image/png",
      });
    assert.equal(comp.status, 201);
    createdCompanyId = comp.body.data.id;

    const prod = await request(app)
      .post("/api/v1/products")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        name: "Integration Ultrasound X1",
        quickOverview: "Portable ultrasound for integration test",
        description: "Detailed clinical description",
        features: "4D imaging",
        isBestSeller: false,
        companyId: createdCompanyId,
      });
    assert.equal(prod.status, 201);
    createdProductId = prod.body.data.id;

    const spec = await request(app)
      .put(`/api/v1/products/${createdProductId}/specification-image`)
      .set("Authorization", `Bearer ${adminToken}`)
      .attach("file", Buffer.from([137, 80, 78, 71]), {
        filename: "spec.png",
        contentType: "image/png",
      });
    assert.equal(spec.status, 200);
    assert.ok(spec.body.data.specificationImageUrl);

    const img = await request(app)
      .post("/api/v1/product-images")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("productId", createdProductId)
      .attach("imageBlob", Buffer.from([137, 80, 78, 71]), {
        filename: "view1.png",
        contentType: "image/png",
      });
    assert.equal(img.status, 201);
    createdImageId = img.body.data.id;

    const pdf = await request(app)
      .post("/api/v1/product-files")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("productId", createdProductId)
      .field("name", "Integration-Brochure.pdf")
      .attach("fileBlob", Buffer.from("%PDF-1.4\n%%EOF"), {
        filename: "Integration-Brochure.pdf",
        contentType: "application/pdf",
      });
    assert.equal(pdf.status, 201);
    createdFileId = pdf.body.data.id;

    // Verify product detail returns embedded gallery + brochures
    const detail = await request(app).get(`/api/v1/products/${createdProductId}`);
    assert.equal(detail.status, 200);
    assert.equal(detail.body.data.moreViews.length, 1);
    assert.equal(detail.body.data.productFiles.length, 1);

    // Rename company & verify product.companyName syncs automatically
    const rename = await request(app)
      .put(`/api/v1/companies/${createdCompanyId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .field("name", "Integration Test Medical Renamed");
    assert.equal(rename.status, 200);

    const afterRename = await request(app).get(`/api/v1/products/${createdProductId}`);
    assert.equal(
      afterRename.body.data.companyName,
      "Integration Test Medical Renamed",
    );

    // Delete individual image & file
    assert.equal(
      (
        await request(app)
          .delete(`/api/v1/product-images/${createdImageId}`)
          .set("Authorization", `Bearer ${adminToken}`)
      ).status,
      200,
    );
    assert.equal(
      (
        await request(app)
          .delete(`/api/v1/product-files/${createdFileId}`)
          .set("Authorization", `Bearer ${adminToken}`)
      ).status,
      200,
    );

    // Cascade delete company -> product must disappear
    const delComp = await request(app)
      .delete(`/api/v1/companies/${createdCompanyId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    assert.equal(delComp.status, 200);
    createdCompanyId = "";

    const gone = await request(app).get(`/api/v1/products/${createdProductId}`);
    assert.equal(gone.status, 404);
  });

  it("Hero media, About, Contact Info, and OpenAPI docs respond with unified format", async () => {
    const heroUp = await request(app)
      .post("/api/v1/hero-photos")
      .set("Authorization", `Bearer ${adminToken}`)
      .attach("file", Buffer.from([137, 80, 78, 71]), {
        filename: "hero-test.png",
        contentType: "image/png",
      });
    assert.equal(heroUp.status, 201);
    createdHeroId = heroUp.body.data.id;

    const about = await request(app).get("/api/v1/about");
    assert.equal(about.status, 200);
    assert.ok(about.body.data.length >= 1);
    assert.ok(about.body.data[0].Introduction.title);

    const contact = await request(app).get("/api/v1/contact-info");
    assert.equal(contact.status, 200);
    assert.ok(contact.body.data.length >= 1);

    const docs = await request(app).get("/api/docs.json");
    assert.equal(docs.status, 200);
    assert.equal(docs.body.openapi, "3.0.3");
  });

  it("Invalid ObjectId returns unified 400 VALIDATION_ERROR", async () => {
    const res = await request(app).get("/api/v1/products/not-a-valid-id");
    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, "VALIDATION_ERROR");
  });
});
