"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { ENQUIRY_TOPICS, type EnquiryTopic } from "@/lib/site";

interface ContactFormProps {
  initialTopic?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  need?: string;
  description?: string;
}

function resolveInitialTopic(raw?: string): EnquiryTopic | "" {
  if (!raw) return "";
  const match = ENQUIRY_TOPICS.find(
    (topic) => topic.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? "";
}

export function ContactForm({ initialTopic }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState<string>(resolveInitialTopic(initialTopic));
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }

    const emailValue = email.trim();
    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      next.email = "Please enter a valid email address.";
    }

    if (!need || !ENQUIRY_TOPICS.includes(need as EnquiryTopic)) {
      next.need = "Please select what you need help with.";
    }

    if (description.trim().length < 20) {
      next.description =
        "Please share a brief description of your project or system (at least 20 characters).";
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim() || undefined,
          email: email.trim(),
          phone: phone.trim() || undefined,
          need,
          description: description.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data?.error ||
            "We could not submit your enquiry right now. Please try again shortly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your project enquiry has been received and our team will review it shortly."
      );
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setNeed("");
      setDescription("");
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your enquiry. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-7 sm:p-9"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-xl font-semibold text-ink-950">
              Enquiry received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-800 sm:text-base">
              {serverMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setServerMessage("");
              }}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-md border border-ink-950/20 bg-white px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-paper-50"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-paper-200 bg-white p-6 sm:p-9"
    >
      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-medium text-ink-950"
          >
            Name <span className="text-accent-700">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className="mt-2 block w-full rounded-md border border-paper-300 bg-paper-50/50 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-500 focus:border-accent-600 focus:bg-white"
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="enquiry-name-error" className="mt-1.5 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-sm font-medium text-ink-950"
          >
            Company{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-2 block w-full rounded-md border border-paper-300 bg-paper-50/50 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-500 focus:border-accent-600 focus:bg-white"
            placeholder="Company or organization name"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-medium text-ink-950"
          >
            Email <span className="text-accent-700">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className="mt-2 block w-full rounded-md border border-paper-300 bg-paper-50/50 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-500 focus:border-accent-600 focus:bg-white"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id="enquiry-email-error" className="mt-1.5 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone / WhatsApp */}
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-medium text-ink-950"
          >
            Phone / WhatsApp{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 block w-full rounded-md border border-paper-300 bg-paper-50/50 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-500 focus:border-accent-600 focus:bg-white"
            placeholder="Optional — include country code"
          />
        </div>
      </div>

      {/* What do you need? */}
      <div className="mt-6">
        <label
          htmlFor="enquiry-need"
          className="block text-sm font-medium text-ink-950"
        >
          What do you need? <span className="text-accent-700">*</span>
        </label>
        <div className="relative mt-2">
          <select
            id="enquiry-need"
            name="need"
            required
            value={need}
            onChange={(e) => {
              setNeed(e.target.value);
              if (errors.need) setErrors((prev) => ({ ...prev, need: undefined }));
            }}
            aria-invalid={Boolean(errors.need)}
            aria-describedby={errors.need ? "enquiry-need-error" : undefined}
            className="block w-full appearance-none rounded-md border border-paper-300 bg-paper-50/50 py-2.5 pl-3.5 pr-10 text-sm text-ink-950 focus:border-accent-600 focus:bg-white"
          >
            <option value="" disabled>
              Select an option
            </option>
            {ENQUIRY_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        {errors.need && (
          <p id="enquiry-need-error" className="mt-1.5 text-xs text-red-700">
            {errors.need}
          </p>
        )}
      </div>

      {/* Project description */}
      <div className="mt-6">
        <label
          htmlFor="enquiry-description"
          className="block text-sm font-medium text-ink-950"
        >
          Project description <span className="text-accent-700">*</span>
        </label>
        <textarea
          id="enquiry-description"
          name="description"
          required
          rows={5}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description)
              setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description
              ? "enquiry-description-error"
              : "enquiry-description-hint"
          }
          className="mt-2 block w-full rounded-md border border-paper-300 bg-paper-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-ink-950 placeholder:text-ink-500 focus:border-accent-600 focus:bg-white"
          placeholder="Briefly describe what you want to build, improve or automate, and any existing systems involved."
        />
        {errors.description ? (
          <p
            id="enquiry-description-error"
            className="mt-1.5 text-xs text-red-700"
          >
            {errors.description}
          </p>
        ) : (
          <p id="enquiry-description-hint" className="mt-1.5 text-xs text-ink-500">
            A few sentences is enough to start a productive conversation.
          </p>
        )}
      </div>

      {/* Server Error Alert */}
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
            aria-hidden="true"
          />
          <p>{serverMessage}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-navy-950 px-6 py-3 text-sm font-semibold text-paper-50 transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              Send Project Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-xs text-ink-500">
          By submitting, you agree to our{" "}
          <Link
            href="/privacy-policy"
            className="underline decoration-ink-500/50 underline-offset-2 hover:text-ink-950"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
