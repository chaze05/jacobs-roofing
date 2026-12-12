import { z } from "zod";
import { products } from "@/data/products";

export const productOptions = [
  ...products.map((product) => ({ value: product.slug, label: product.name })),
  { value: "other", label: "Other / Multiple products" },
] as const;

const allowedProductValues = new Set<string>(productOptions.map((option) => option.value));

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  contactNumber: z
    .string()
    .trim()
    .min(7, "Please enter your contact number.")
    .max(24, "Contact number is too long.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 7 && digits.length <= 15;
    }, "Enter a valid contact number (7–15 digits)."),
  email: z
    .string()
    .trim()
    .max(160, "Email must be 160 characters or fewer.")
    .refine(
      (value) => value === "" || emailPattern.test(value),
      "Enter a valid email address.",
    ),
  product: z
    .string()
    .trim()
    .min(1, "Please select a product.")
    .refine(
      (value) => allowedProductValues.has(value),
      "Please select a product from the list.",
    ),
  quantity: z
    .string()
    .trim()
    .min(1, "Please enter your estimated quantity.")
    .max(120, "Quantity must be 120 characters or fewer."),
  specifications: z
    .string()
    .trim()
    .max(300, "Keep specifications under 300 characters.")
    .optional()
    .or(z.literal("")),
  location: z
    .string()
    .trim()
    .min(3, "Please enter your project location.")
    .max(160, "Location must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1,000 characters or fewer.")
    .optional()
    .or(z.literal("")),
  website: z.string().max(200).optional(),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;
