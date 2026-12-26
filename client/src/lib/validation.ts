import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    ),
});

export const companySchema = z.object({
  name: z.string().min(1, "Company name is required"),
  description: z.string().min(1, "Description is required"),
  logo: z.string().min(1, "Logo is required"),
});

export const aboutSchema = z.object({
  Introduction: z.object({
    title: z.string().min(1, "Title is required"),
    subTitle: z.string(),
    description: z.string().min(1, "Description is required"),
  }),
  managerMessage: z.string(),
  about: z.string(),
});

export const contactSchema = z.object({
  address: z.string().min(1, "Address is required"),
  lan: z.string().min(1, "Longitude is required"),
  lat: z.string().min(1, "Latitude is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  fax: z.string().min(1, "Fax number is required"),
  phone: z.string().min(1, "Phone number is required"),
});

/** Product create/edit form — use useForm<ProductFormInput, unknown, ProductFormInput> + zodResolver; parse with productSchema for API payload (ProductFormData). */
export const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  quickOverview: z.string().min(1, "Quick overview is required"),
  description: z.string().min(1, "Description is required"),
  features: z.string().optional(),
  equipmentComponents: z.string().optional(),
  options: z.string().optional(),
  applications: z.string().optional(),
  isBestSeller: z.boolean().default(false),
  companyId: z.number().min(1, "Company is required"),
});

export const contactWebsiteFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
    .regex(
      /^[a-zA-Z\s'-]+$/,
      "Name can only contain letters, spaces, hyphens, and apostrophes",
    ),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((phone) => {
      if (!phone) return true;
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
    }, "Please enter a valid phone number (at least 10 digits)"),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(100, "Subject must be less than 100 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

export type ContactWebsiteFormData = z.infer<typeof contactWebsiteFormSchema>;

export type LoginFormData = z.infer<typeof loginSchema>;
export type CompanyFormData = z.infer<typeof companySchema>;
export type AboutFormData = z.infer<typeof aboutSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
/** Raw form values (e.g. optional fields before Zod defaults apply) */
export type ProductFormInput = z.input<typeof productSchema>;
/** Parsed / API payload shape after Zod defaults and coercion */
export type ProductFormData = z.output<typeof productSchema>;
