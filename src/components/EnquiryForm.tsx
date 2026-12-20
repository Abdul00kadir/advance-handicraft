"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { PRODUCT_INTEREST_OPTIONS, buildWhatsAppUrl } from "@/data/site";

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  productInterest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  productInterest?: string;
  message?: string;
}

export default function EnquiryForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    companyName: "",
    phone: "",
    productInterest: PRODUCT_INTEREST_OPTIONS[0],
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 8) {
      next.phone = "Please enter a valid contact phone number.";
    }
    if (!form.productInterest) {
      next.productInterest = "Please select a product interest.";
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message =
        "Please share brief requirement details (product type, size, or estimated quantity).";
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const lines = [
      "Hello Advance Handicrafts,",
      "",
      "I would like to submit a B2B product enquiry:",
      `• Full Name: ${form.fullName.trim()}`,
      form.companyName.trim()
        ? `• Company Name: ${form.companyName.trim()}`
        : null,
      `• Phone Number: ${form.phone.trim()}`,
      `• Product Interest: ${form.productInterest}`,
      `• Requirement / Message: ${form.message.trim()}`,
      "",
      "Please share availability and bulk supply details. Thank you.",
    ].filter((line): line is string => line !== null);

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Full Name <span className="text-sage-dark">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm({ ...form, fullName: e.target.value });
              if (errors.fullName) setErrors({ ...errors, fullName: undefined });
            }}
            placeholder="e.g., Arjun Mehta"
            className={`w-full rounded-sm border bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-metallic transition-colors focus:border-sage focus:bg-surface focus:outline-none ${
              errors.fullName ? "border-red-700/60" : "border-border-strong"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Company Name (optional) */}
        <div>
          <label
            htmlFor="companyName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Company Name{" "}
            <span className="font-normal normal-case tracking-normal text-text-muted">
              (Optional)
            </span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="e.g., Greenleaf Decor Pvt. Ltd."
            className="w-full rounded-sm border border-border-strong bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-metallic transition-colors focus:border-sage focus:bg-surface focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Phone Number <span className="text-sage-dark">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="+91 98XXX XXXXX"
            className={`w-full rounded-sm border bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-metallic transition-colors focus:border-sage focus:bg-surface focus:outline-none ${
              errors.phone ? "border-red-700/60" : "border-border-strong"
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Product Interest */}
        <div>
          <label
            htmlFor="productInterest"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
          >
            Product Interest <span className="text-sage-dark">*</span>
          </label>
          <select
            id="productInterest"
            name="productInterest"
            required
            value={form.productInterest}
            onChange={(e) => {
              setForm({ ...form, productInterest: e.target.value });
              if (errors.productInterest) {
                setErrors({ ...errors, productInterest: undefined });
              }
            }}
            className={`w-full rounded-sm border bg-cream px-4 py-3 text-sm text-charcoal transition-colors focus:border-sage focus:bg-surface focus:outline-none ${
              errors.productInterest
                ? "border-red-700/60"
                : "border-border-strong"
            }`}
          >
            {PRODUCT_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          Message / Requirement <span className="text-sage-dark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Specify preferred shapes, approximate dimensions, sheet gauge/finish, or estimated wholesale order quantity..."
          className={`w-full resize-y rounded-sm border bg-cream px-4 py-3 text-sm leading-relaxed text-charcoal placeholder:text-metallic transition-colors focus:border-sage focus:bg-surface focus:outline-none ${
            errors.message ? "border-red-700/60" : "border-border-strong"
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] transition-colors hover:bg-whatsapp-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:w-auto cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Request via WhatsApp</span>
        </button>

        <p className="mt-3 text-xs leading-relaxed text-text-muted">
          Clicking this button validates your enquiry and opens WhatsApp with
          all details pre-formatted—simply press send to connect directly with
          our Moradabad desk.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-sm border border-sage/30 bg-sage-tint/70 p-4 text-xs leading-relaxed text-charcoal"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-dark" />
          <p>
            Your formatted enquiry has been opened in WhatsApp. If the window
            did not open automatically, please check your browser pop-up
            settings or message us directly on{" "}
            <strong className="font-semibold">+91 97612 78612</strong>.
          </p>
        </div>
      )}
    </form>
  );
}
