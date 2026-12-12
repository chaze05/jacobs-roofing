import { NextResponse } from "next/server";
import { buildInquiryEmail, type InquiryApiResponse } from "@/lib/inquiry";
import { inquirySchema, type InquiryFormValues } from "@/lib/validations";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Invalid request body. Please refresh the page and try again.",
        fieldErrors: {},
      },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof InquiryFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key as keyof InquiryFormValues]) {
        fieldErrors[key as keyof InquiryFormValues] = issue.message;
      }
    }

    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const values = parsed.data;

  if (values.website) {
    return NextResponse.json<InquiryApiResponse>({
      ok: true,
      delivered: false,
      message: "Thank you! Your inquiry has been received.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() ||
    "Jacob's Roofing Website <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        code: "DELIVERY_NOT_CONFIGURED",
        message:
          "Online inquiry delivery is not configured yet. Send your inquiry through WhatsApp or Viber instead.",
      },
      { status: 503 },
    );
  }

  const email = buildInquiryEmail(values);

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: email.subject,
        html: email.html,
        text: email.text,
        ...(email.replyTo ? { reply_to: email.replyTo } : {}),
      }),
    });

    if (!resendResponse.ok) {
      console.error(
        "Resend inquiry delivery failed:",
        resendResponse.status,
        (await resendResponse.text().catch(() => "")).slice(0, 300),
      );
      return NextResponse.json<InquiryApiResponse>(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We couldn't send your inquiry right now. Please try WhatsApp, Viber, or call us instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json<InquiryApiResponse>({
      ok: true,
      delivered: true,
      message: "Thank you! Your inquiry has been sent to our team.",
    });
  } catch (error) {
    console.error("Resend inquiry request error:", error);
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "We couldn't send your inquiry right now. Please try WhatsApp, Viber, or call us instead.",
      },
      { status: 502 },
    );
  }
}
