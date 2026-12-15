import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@/data/business";
import { galleryItems } from "@/data/gallery";
import {
  featuredTileSpan,
  getProductsByCategory,
  products,
  tileSpanColors,
} from "@/data/products";
import {
  buildInquiryEmail,
  buildInquiryMessage,
  buildWhatsAppUrl,
  getProductLabel,
} from "@/lib/inquiry";
import { inquirySchema } from "@/lib/validations";

const validInquiry = {
  name: "Maria Santos",
  contactNumber: "0917 123 4567",
  email: "maria@example.com",
  product: "tile-span-roofing",
  quantity: "40 sheets",
  specifications: "0.5 mm, 12 ft, Gray",
  location: "Orani, Bataan",
  message: "Please share availability.",
  website: "",
};

describe("inquirySchema", () => {
  it("accepts a complete valid inquiry", () => {
    const result = inquirySchema.safeParse(validInquiry);
    expect(result.success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const result = inquirySchema.safeParse({});
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0]);
      expect(fields).toEqual(
        expect.arrayContaining(["name", "contactNumber", "product", "quantity", "location"]),
      );
    }
  });

  it("allows an empty optional email and rejects an invalid one", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, email: "" }).success).toBe(true);
    expect(inquirySchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(
      false,
    );
  });

  it("validates phone-like contact numbers", () => {
    expect(
      inquirySchema.safeParse({ ...validInquiry, contactNumber: "123" }).success,
    ).toBe(false);
    expect(
      inquirySchema.safeParse({ ...validInquiry, contactNumber: "+63 961 653 4672" }).success,
    ).toBe(true);
  });

  it("rejects unknown products but accepts other / multiple", () => {
    expect(
      inquirySchema.safeParse({ ...validInquiry, product: "not-a-product" }).success,
    ).toBe(false);
    expect(inquirySchema.safeParse({ ...validInquiry, product: "other" }).success).toBe(true);
  });

  it("trims the customer name", () => {
    const result = inquirySchema.safeParse({ ...validInquiry, name: "  Maria Santos  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Maria Santos");
  });
});

describe("product catalog configuration", () => {
  it("exposes 12 products grouped across three categories", () => {
    expect(products).toHaveLength(12);
    expect(getProductsByCategory("all")).toHaveLength(12);
    expect(getProductsByCategory("roofing-sheets")).toHaveLength(4);
    expect(getProductsByCategory("steel-products")).toHaveLength(5);
    expect(getProductsByCategory("accessories")).toHaveLength(3);
  });

  it("keeps slugs unique and all product images present on disk", () => {
    const slugs = products.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const product of products) {
      expect(product.image.startsWith("/images/products/")).toBe(true);
      expect(fs.existsSync(path.join(process.cwd(), "public", product.image))).toBe(true);
    }
  });

  it("lists nine advertised Tile Span colors and published specs", () => {
    expect(tileSpanColors).toHaveLength(featuredTileSpan.colorCount);
    expect(tileSpanColors.map((color) => color.name)).toEqual([
      "Terra Cotta",
      "Blue",
      "Brown",
      "Gray",
      "Green",
      "Red",
      "White",
      "Beige",
      "Foam Green",
    ]);
    const tileSpan = products.find((product) => product.slug === "tile-span-roofing");
    expect(tileSpan?.specs).toBeTruthy();
    const specValues = (tileSpan?.specs ?? []).map((spec) => spec.value).join(" ");
    expect(specValues).toContain("0.4 mm and 0.5 mm");
    expect(specValues).toContain("1–60 feet");
    expect(specValues).toContain("108 cm");
    expect(specValues).toContain("97 cm");
  });

  it("keeps hero, about, featured and gallery images present on disk", () => {
    const imagePaths = [
      "/images/hero.jpg",
      "/images/about-roofing.jpg",
      "/images/why-choose-us.jpg",
      featuredTileSpan.image,
      ...galleryItems.map((item) => item.src),
    ];
    for (const imagePath of imagePaths) {
      expect(fs.existsSync(path.join(process.cwd(), "public", imagePath))).toBe(true);
    }
  });
});

describe("business contact helpers", () => {
  it("uses verified phone, WhatsApp and Facebook links", () => {
    expect(business.phones.map((phone) => phone.tel)).toEqual([
      "+639954855470",
      "+639616534672",
    ]);
    expect(business.whatsapp.baseUrl).toBe("https://wa.me/639616534672");
    expect(business.facebookUrl).toBe("https://www.facebook.com/522713757597823/");
  });

  it("builds the default WhatsApp link with the required prefilled message", () => {
    expect(buildWhatsAppUrl()).toBe(
      "https://wa.me/639616534672?text=Hello%20Jacob's%20Roofing!%20I%20would%20like%20to%20inquire%20about%20your%20roofing%20products.",
    );
  });

  it("builds a detailed WhatsApp handoff message from form values", () => {
    const message = buildInquiryMessage(validInquiry);
    expect(message).toContain("Name: Maria Santos");
    expect(message).toContain("Product: Tile Span Roofing");
    expect(message).toContain("Estimated Quantity: 40 sheets");
  });

  it("labels products and the other option for messages", () => {
    expect(getProductLabel("tile-span-roofing")).toBe("Tile Span Roofing");
    expect(getProductLabel("other")).toBe("Other / Multiple products");
  });

  it("builds an escaped inquiry email with reply-to", () => {
    const email = buildInquiryEmail({
      ...validInquiry,
      name: "<script>alert(1)</script>",
      email: "customer@example.com",
    });
    expect(email.subject).toContain("Tile Span Roofing");
    expect(email.replyTo).toBe("customer@example.com");
    expect(email.html).not.toContain("<script>alert(1)</script>");
    expect(email.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(email.text).toContain("Name: <script>alert(1)</script>");
  });
});
