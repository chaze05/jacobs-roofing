"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { ViberIcon, WhatsAppIcon } from "@/components/icons";
import { business } from "@/data/business";
import {
  buildInquiryMessage,
  buildWhatsAppUrl,
  type InquiryApiResponse,
} from "@/lib/inquiry";
import {
  inquirySchema,
  productOptions,
  type InquiryFormValues,
} from "@/lib/validations";
import { PRODUCT_QUOTE_EVENT, cn } from "@/lib/utils";

const defaultValues: InquiryFormValues = {
  name: "",
  contactNumber: "",
  email: "",
  product: "",
  quantity: "",
  specifications: "",
  location: "",
  message: "",
  website: "",
};

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/35 transition duration-200 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20 disabled:cursor-not-allowed disabled:opacity-60";

const labelBase =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/60";

type FormStatus = "idle" | "submitting" | "success" | "fallback" | "error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [fallbackValues, setFallbackValues] = useState<InquiryFormValues | null>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues,
    mode: "onTouched",
  });

  useEffect(() => {
    const onSelectProduct = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      if (productOptions.some((option) => option.value === slug)) {
        setValue("product", slug, { shouldValidate: true, shouldDirty: true });
      }
    };

    window.addEventListener(PRODUCT_QUOTE_EVENT, onSelectProduct);
    return () => window.removeEventListener(PRODUCT_QUOTE_EVENT, onSelectProduct);
  }, [setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setStatus("submitting");
    setServerMessage("");
    setFallbackValues(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => null)) as
        | InquiryApiResponse
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        setServerMessage(data.message);
        reset(defaultValues);
        return;
      }

      if (data && !data.ok) {
        if (data.code === "VALIDATION_ERROR") {
          (
            Object.entries(data.fieldErrors) as Array<
              [keyof InquiryFormValues, string]
            >
          ).forEach(([field, message]) => {
            if (field in defaultValues) {
              setError(field, { type: "server", message });
            }
          });
          setStatus("error");
          setServerMessage(data.message);
          return;
        }

        setFallbackValues(values);
        setStatus(data.code === "DELIVERY_NOT_CONFIGURED" ? "fallback" : "error");
        setServerMessage(data.message);
        return;
      }

      setFallbackValues(values);
      setStatus("error");
      setServerMessage(
        "We couldn't send your inquiry right now. Please try again or reach us on WhatsApp.",
      );
    } catch {
      setFallbackValues(values);
      setStatus("error");
      setServerMessage(
        "Connection problem — please check your internet and try again, or send your inquiry via WhatsApp.",
      );
    }
  });

  useEffect(() => {
    if (status !== "fallback" && status !== "error") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    feedbackRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
  }, [status]);

  const busy = status === "submitting";
  const showFeedback = status === "fallback" || status === "error";

  if (status === "success") {
    return (
      <motion.div
        key="inquiry-success"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-emerald-200 bg-emerald-50 p-8 text-center shadow-card sm:p-12"
      >
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-3xl font-bold uppercase text-charcoal sm:text-4xl">
          Inquiry sent!
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/65">
          {serverMessage || "Thank you! Your inquiry has been sent to our team."}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setServerMessage("");
            }}
            className="rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-white transition hover:bg-orange hover:text-charcoal"
          >
            Send Another Inquiry
          </button>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-3 text-sm font-bold text-charcoal transition hover:border-orange hover:text-orange-deep"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-charcoal/10 bg-white p-6 shadow-card sm:p-8 lg:p-9">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-deep">
          Quotation Form
        </p>
        <h3 className="mt-2 font-heading text-3xl font-bold uppercase leading-none text-charcoal sm:text-4xl">
          Tell us about your project.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
          Share your product, quantity, and project details. Fields marked{" "}
          <span className="font-bold text-orange-deep">*</span> are required.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        noValidate
        aria-label="Roofing quotation inquiry"
        className="space-y-5"
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelBase}>
              Full Name <span className="text-orange-deep">*</span>
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Juan Dela Cruz"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={cn(inputBase, errors.name ? "border-red-300" : "border-charcoal/15")}
              {...register("name")}
            />
            <FieldError id="name-error" message={errors.name?.message} />
          </div>

          <div>
            <label htmlFor="contactNumber" className={labelBase}>
              Contact Number <span className="text-orange-deep">*</span>
            </label>
            <input
              id="contactNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="09XX XXX XXXX"
              aria-required="true"
              aria-invalid={Boolean(errors.contactNumber)}
              aria-describedby={errors.contactNumber ? "contactNumber-error" : undefined}
              className={cn(
                inputBase,
                errors.contactNumber ? "border-red-300" : "border-charcoal/15",
              )}
              {...register("contactNumber")}
            />
            <FieldError
              id="contactNumber-error"
              message={errors.contactNumber?.message}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={labelBase}>
              Email{" "}
              <span className="font-medium normal-case tracking-normal text-charcoal/35">
                (optional)
              </span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn(inputBase, errors.email ? "border-red-300" : "border-charcoal/15")}
              {...register("email")}
            />
            <FieldError id="email-error" message={errors.email?.message} />
          </div>

          <div>
            <label htmlFor="product" className={labelBase}>
              Product <span className="text-orange-deep">*</span>
            </label>
            <div className="relative">
              <select
                id="product"
                aria-required="true"
                aria-invalid={Boolean(errors.product)}
                aria-describedby={errors.product ? "product-error" : undefined}
                className={cn(
                  inputBase,
                  "appearance-none pr-10",
                  errors.product ? "border-red-300" : "border-charcoal/15",
                )}
                {...register("product")}
              >
                <option value="" disabled>
                  Select a product
                </option>
                {productOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45"
                aria-hidden="true"
              />
            </div>
            <FieldError id="product-error" message={errors.product?.message} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quantity" className={labelBase}>
              Estimated Quantity <span className="text-orange-deep">*</span>
            </label>
            <input
              id="quantity"
              type="text"
              placeholder="e.g. 40 sheets / 120 sqm"
              aria-required="true"
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? "quantity-error" : undefined}
              className={cn(inputBase, errors.quantity ? "border-red-300" : "border-charcoal/15")}
              {...register("quantity")}
            />
            <FieldError id="quantity-error" message={errors.quantity?.message} />
          </div>

          <div>
            <label htmlFor="location" className={labelBase}>
              Project Location <span className="text-orange-deep">*</span>
            </label>
            <input
              id="location"
              type="text"
              autoComplete="address-level2"
              placeholder="Municipality / city, province"
              aria-required="true"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "location-error" : undefined}
              className={cn(inputBase, errors.location ? "border-red-300" : "border-charcoal/15")}
              {...register("location")}
            />
            <FieldError id="location-error" message={errors.location?.message} />
          </div>
        </div>

        <div>
          <label htmlFor="specifications" className={labelBase}>
            Preferred Length or Specifications{" "}
            <span className="font-medium normal-case tracking-normal text-charcoal/35">
              (optional)
            </span>
          </label>
          <input
            id="specifications"
            type="text"
            placeholder="e.g. 0.5 mm tile span, 12 ft lengths, color Gray"
            aria-invalid={Boolean(errors.specifications)}
            aria-describedby={errors.specifications ? "specifications-error" : undefined}
            className={cn(
              inputBase,
              errors.specifications ? "border-red-300" : "border-charcoal/15",
            )}
            {...register("specifications")}
          />
          <FieldError
            id="specifications-error"
            message={errors.specifications?.message}
          />
        </div>

        <div>
          <label htmlFor="message" className={labelBase}>
            Additional Message{" "}
            <span className="font-medium normal-case tracking-normal text-charcoal/35">
              (optional)
            </span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your roof, timeline, or any questions..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(
              inputBase,
              "min-h-28 resize-y",
              errors.message ? "border-red-300" : "border-charcoal/15",
            )}
            {...register("message")}
          />
          <FieldError id="message-error" message={errors.message?.message} />
        </div>

        {showFeedback ? (
          <div
            ref={feedbackRef}
            role="alert"
            className="rounded-2xl border border-orange/35 bg-orange/10 p-4 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-orange-deep"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-charcoal">
                  {status === "fallback"
                    ? "Send your inquiry directly"
                    : "Inquiry not sent yet"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                  {serverMessage}
                </p>
                {fallbackValues ? (
                  <>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={buildWhatsAppUrl(buildInquiryMessage(fallbackValues))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-charcoal transition hover:bg-[#1fc05f]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={business.viber.href}
                        className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-charcoal transition hover:border-orange hover:text-orange-deep"
                      >
                        <ViberIcon className="h-4 w-4 text-[#7360f2]" />
                        Open Viber
                      </a>
                      <a
                        href={`tel:${business.phones[0].tel}`}
                        className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-charcoal transition hover:border-orange hover:text-orange-deep"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call Us
                      </a>
                    </div>
                    <p className="mt-3 text-[11px] leading-relaxed text-charcoal/50">
                      Your inquiry details are prefilled for WhatsApp. Viber opens a chat
                      with {business.viber.label}; you can copy and paste your message
                      there.
                    </p>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={busy}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-bold text-charcoal shadow-[0_16px_35px_-18px_rgba(242,140,40,0.9)] transition hover:bg-orange-bright disabled:cursor-not-allowed disabled:opacity-70"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending Inquiry...
              </>
            ) : (
              <>
                Send Inquiry
                <Send
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
          <p className="text-xs leading-relaxed text-charcoal/45">
            Prefer chat?{" "}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-charcoal underline decoration-orange decoration-2 underline-offset-4 transition hover:text-orange-deep"
            >
              Message us on WhatsApp
            </a>
          </p>
        </div>

        <p className="text-[11px] leading-relaxed text-charcoal/40">
          We use the details you submit only to respond to your roofing inquiry.
        </p>
      </form>
    </div>
  );
}
