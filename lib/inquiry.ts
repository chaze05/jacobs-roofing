import { business } from "@/data/business";
import { getProductBySlug } from "@/data/products";
import type { InquiryFormValues } from "@/lib/validations";

export type InquiryApiResponse =
  | { ok: true; delivered: boolean; message: string }
  | {
      ok: false;
      code: "VALIDATION_ERROR";
      message: string;
      fieldErrors: Partial<Record<keyof InquiryFormValues, string>>;
    }
  | {
      ok: false;
      code: "DELIVERY_NOT_CONFIGURED" | "DELIVERY_FAILED";
      message: string;
    };

export function getProductLabel(slug: string) {
  if (slug === "other") return "Other / Multiple products";
  return getProductBySlug(slug)?.name ?? "Product inquiry";
}

export function buildWhatsAppUrl(message?: string) {
  return `${business.whatsapp.baseUrl}?text=${encodeURIComponent(
    message?.trim() || business.whatsapp.defaultMessage,
  )}`;
}

export function buildInquiryMessage(values: Partial<InquiryFormValues>) {
  const lines = [
    "Hello Jacob's Roofing! I would like to inquire about your roofing products.",
  ];

  const details: Array<[string, string | undefined]> = [
    ["Name", values.name],
    ["Contact Number", values.contactNumber],
    ["Email", values.email],
    ["Product", values.product ? getProductLabel(values.product) : undefined],
    ["Estimated Quantity", values.quantity],
    ["Preferred Length / Specifications", values.specifications],
    ["Project Location", values.location],
    ["Additional Message", values.message],
  ];

  const filled = details.filter(([, value]) => Boolean(value && value.trim()));
  if (filled.length) {
    lines.push("");
    filled.forEach(([label, value]) => {
      lines.push(`${label}: ${value?.trim()}`);
    });
  }

  return lines.join("\n");
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });
}

export function buildInquiryEmail(values: InquiryFormValues) {
  const product = getProductLabel(values.product);
  const rows: Array<[string, string]> = [
    ["Name", values.name],
    ["Contact number", values.contactNumber],
    ["Email", values.email || "Not provided"],
    ["Product", product],
    ["Estimated quantity", values.quantity],
    ["Preferred length / specifications", values.specifications || "Not provided"],
    ["Project location", values.location],
    ["Additional message", values.message || "Not provided"],
  ];

  const text = [
    "New roofing inquiry from the Jacob's Roofing website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#15191F;line-height:1.55;max-width:640px">
      <h2 style="margin:0 0 4px;font-size:22px">New roofing inquiry</h2>
      <p style="margin:0 0 18px;color:#5b6472">Submitted through the Jacob&apos;s Roofing website quotation form.</p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e4e7ec;border-radius:10px;overflow:hidden">
        <tbody>
          ${rows
            .map(
              ([label, value], index) => `
            <tr style="background:${index % 2 === 0 ? "#f8f9fb" : "#ffffff"}">
              <th align="left" style="padding:10px 14px;width:38%;font-size:12px;color:#5b6472;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top">${escapeHtml(label)}</th>
              <td style="padding:10px 14px;font-size:14px">${escapeHtml(value).replace(/\n/g, "<br/>")}</td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
      <p style="margin:18px 0 0;font-size:12px;color:#8b95a5">Reply directly to this email to contact the customer${
        values.email ? ` at ${escapeHtml(values.email)}` : ""
      }.</p>
    </div>
  `.trim();

  return {
    subject: `New roofing inquiry: ${product} — ${values.name}`,
    html,
    text,
    replyTo: values.email || undefined,
  };
}
