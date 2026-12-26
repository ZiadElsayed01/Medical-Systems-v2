export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Medical Systems API",
    version: "1.0.0",
    description:
      "Node.js + TypeScript + MongoDB REST API for Medical Systems (Vercel Serverless ready).",
  },
  servers: [
    { url: "/api/v1", description: "API v1" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/auth/login": { post: { tags: ["Auth"], summary: "Admin/User login" } },
    "/auth/register": { post: { tags: ["Auth"], summary: "Register user" } },
    "/auth/me": { get: { tags: ["Auth"], summary: "Get authenticated user", security: [{ bearerAuth: [] }] } },
    "/auth/logout": { post: { tags: ["Auth"], summary: "Logout", security: [{ bearerAuth: [] }] } },
    "/companies": {
      get: { tags: ["Companies"], summary: "List companies (paginated + search)" },
      post: { tags: ["Companies"], summary: "Create company with logo upload (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/companies/{id}": {
      get: { tags: ["Companies"], summary: "Get company by ID" },
      put: { tags: ["Companies"], summary: "Update company (ADMIN)", security: [{ bearerAuth: [] }] },
      delete: { tags: ["Companies"], summary: "Delete company and cascade products (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/products": {
      get: { tags: ["Products"], summary: "List products (paginated, search, companyId, companyName, isBestSeller, status, sort)" },
      post: { tags: ["Products"], summary: "Create product (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/products/{id}": {
      get: { tags: ["Products"], summary: "Get product by ID with gallery & brochures" },
      put: { tags: ["Products"], summary: "Update product (ADMIN)", security: [{ bearerAuth: [] }] },
      delete: { tags: ["Products"], summary: "Delete product and media assets (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/products/{id}/related": {
      get: { tags: ["Products"], summary: "Get related products from the same company" },
    },
    "/products/{id}/specification-image": {
      put: { tags: ["Products"], summary: "Upload/replace product specification image (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/product-images": {
      get: { tags: ["Product Images"], summary: "List all product images" },
      post: { tags: ["Product Images"], summary: "Upload product gallery image (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/product-images/{id}": {
      get: { tags: ["Product Images"], summary: "Get product image by ID" },
      delete: { tags: ["Product Images"], summary: "Delete product image (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/product-files/product/{productId}": {
      get: { tags: ["Product Files"], summary: "List PDF brochures for a product" },
    },
    "/product-files": {
      post: { tags: ["Product Files"], summary: "Upload product PDF brochure (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/product-files/{id}": {
      delete: { tags: ["Product Files"], summary: "Delete product PDF brochure (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/hero-photos": {
      get: { tags: ["Hero Media"], summary: "List hero slider images/videos" },
      post: { tags: ["Hero Media"], summary: "Upload hero image/video (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/hero-photos/{id}": {
      get: { tags: ["Hero Media"], summary: "Get hero media by ID" },
      put: { tags: ["Hero Media"], summary: "Replace hero media (ADMIN)", security: [{ bearerAuth: [] }] },
      delete: { tags: ["Hero Media"], summary: "Delete hero media (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/about": {
      get: { tags: ["About"], summary: "List About records" },
      post: { tags: ["About"], summary: "Create About record (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/about/{id}": {
      get: { tags: ["About"], summary: "Get About record by ID" },
      put: { tags: ["About"], summary: "Update About record (ADMIN)", security: [{ bearerAuth: [] }] },
      delete: { tags: ["About"], summary: "Delete About record (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/contact-info": {
      get: { tags: ["Contact Info"], summary: "List Contact Info records" },
      post: { tags: ["Contact Info"], summary: "Create Contact Info (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/contact-info/{id}": {
      get: { tags: ["Contact Info"], summary: "Get Contact Info by ID" },
      put: { tags: ["Contact Info"], summary: "Update Contact Info (ADMIN)", security: [{ bearerAuth: [] }] },
      delete: { tags: ["Contact Info"], summary: "Delete Contact Info (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/stats": {
      get: { tags: ["Stats"], summary: "Get lightweight dashboard counts & aggregations" },
    },
    "/uploads/sign": {
      post: { tags: ["Uploads"], summary: "Generate signed direct upload params for Cloudinary (ADMIN)", security: [{ bearerAuth: [] }] },
    },
  },
};
