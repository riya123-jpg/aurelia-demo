"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Check, ChevronDown } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildContactMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export const enquiryCategories = [
  "General enquiry",
  "Watches",
  "Rings",
  "Necklaces",
  "Sizing & availability",
  "Custom enquiry",
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number];

type FormValues = {
  name: string;
  contact: string;
  productReference: string;
  category: EnquiryCategory;
  message: string;
};

type EnquiryFormProps = {
  initialCategory?: string;
  initialProduct?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (EMAIL_PATTERN.test(trimmed)) return true;

  if (!PHONE_ALLOWED_PATTERN.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const inputClass =
  "mt-2 block w-full border border-line bg-ivory px-4 py-3 text-base text-ink transition-colors focus:border-ink focus:outline-none aria-invalid:border-red-800";

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, optional, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-ink">
        {label}
        {optional && <span className="text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

function resolveInitialCategory(value?: string): EnquiryCategory {
  if (!value) return "General enquiry";
  const match = enquiryCategories.find(
    (item) => item.toLowerCase() === value.trim().toLowerCase(),
  );
  return match ?? "General enquiry";
}

export function EnquiryForm({
  initialCategory,
  initialProduct,
}: EnquiryFormProps) {
  const defaultCategory = resolveInitialCategory(initialCategory);
  const defaultProductReference = initialProduct?.trim() ?? "";

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      contact: "",
      productReference: defaultProductReference,
      category: defaultCategory,
      message: "",
    },
  });

  const messageValue = useWatch({ control, name: "message", defaultValue: "" });

  const [selectedCategory, setSelectedCategory] =
    useState<EnquiryCategory>(defaultCategory);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [prepared, setPrepared] = useState<{
    text: string;
    href: string;
  } | null>(null);
  const readyHeading = useRef<HTMLHeadingElement>(null);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (prepared) readyHeading.current?.focus();
  }, [prepared]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (!dropdownContainerRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

  const updateCategory = (category: EnquiryCategory) => {
    setSelectedCategory(category);
    setValue("category", category, { shouldDirty: true });
  };

  const selectCategory = (category: EnquiryCategory) => {
    updateCategory(category);
    setDropdownOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = enquiryCategories.indexOf(selectedCategory);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % enquiryCategories.length;
      updateCategory(enquiryCategories[nextIndex]);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex =
        (currentIndex - 1 + enquiryCategories.length) % enquiryCategories.length;
      updateCategory(enquiryCategories[prevIndex]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setDropdownOpen((prev) => !prev);
    }
  };

  const onSubmit = (values: FormValues) => {
    if (isLocked) return;
    setIsLocked(true);
    const text = buildContactMessage(values);
    const href = buildWhatsAppLink(text);
    setPrepared({ text, href });
    if (href.startsWith("https://wa.me/")) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
    setIsLocked(false);
  };

  if (prepared) {
    return (
      <div className="border border-line bg-cream/30 p-6 md:p-8">
        <h3
          ref={readyHeading}
          tabIndex={-1}
          className="font-serif text-2xl focus:outline-none"
        >
          Your message is ready for WhatsApp
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
          If WhatsApp did not open automatically in a new tab, use the link below.
          Your message is sent only when you choose to send it in WhatsApp.
        </p>
        <p className="mt-5 whitespace-pre-line border-l-2 border-brass bg-stone/60 p-4 text-sm leading-relaxed text-ink">
          {prepared.text}
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <WhatsAppButton href={prepared.href}>Open WhatsApp</WhatsAppButton>
          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="inline-flex items-center justify-center border border-ink px-7 py-4 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field id="name" label="Name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
          {...register("name", {
            required: "Please enter your name.",
            validate: (value) =>
              value.trim().length >= 2 || "Please enter at least 2 characters.",
          })}
        />
      </Field>

      <Field id="contact" label="Email or phone" error={errors.contact?.message}>
        <input
          id="contact"
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com or +91 ..."
          aria-required="true"
          aria-invalid={errors.contact ? "true" : undefined}
          aria-describedby={errors.contact ? "contact-error" : undefined}
          className={inputClass}
          {...register("contact", {
            required: "Please provide an email address or phone number.",
            validate: (value) =>
              isValidEmailOrPhone(value) ||
              "Please enter a valid email address or phone number (7–15 digits).",
          })}
        />
      </Field>

      <Field id="productReference" label="Product or reference" optional>
        <input
          id="productReference"
          type="text"
          placeholder="e.g. Octagon Bracelet Watch (AU-015)"
          className={inputClass}
          {...register("productReference")}
        />
      </Field>

      <div ref={dropdownContainerRef}>
        <label id="category-label" htmlFor="category" className="text-sm text-ink">
          Enquiry category
        </label>
        <input type="hidden" {...register("category")} />
        <div className="relative mt-2">
          <button
            ref={triggerRef}
            id="category"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-labelledby="category-label category"
            onClick={() => setDropdownOpen((prev) => !prev)}
            onKeyDown={handleTriggerKeyDown}
            className="flex w-full items-center justify-between border border-line bg-ivory px-4 py-3 text-left text-base text-ink transition-colors hover:border-ink/60 focus:border-ink focus:outline-none"
          >
            <span>{selectedCategory}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-muted transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              aria-labelledby="category-label"
              className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto border border-line bg-warm-white py-1"
            >
              {enquiryCategories.map((category) => {
                const isSelected = category === selectedCategory;
                return (
                  <li key={category} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => selectCategory(category)}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-cream/65 font-medium text-ink"
                          : "text-ink/85 hover:bg-cream/35"
                      }`}
                    >
                      <span>{category}</span>
                      {isSelected && (
                        <Check size={14} aria-hidden="true" className="text-brass" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          aria-required="true"
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          className={`${inputClass} resize-y`}
          {...register("message", {
            required: "Please write a short message.",
            validate: (value) =>
              value.trim().length >= 10 ||
              "Please add a little more detail (at least 10 characters).",
            maxLength: {
              value: 500,
              message: "Please keep your message under 500 characters.",
            },
          })}
        />
        <div
          id="message-hint"
          className="mt-2 flex items-center justify-between text-[13px] text-muted"
        >
          <span>Include sizing, availability or question details</span>
          <span className="tabular-nums">{messageValue.length} / 500</span>
        </div>
      </Field>

      <div>
        <button
          type="submit"
          disabled={isLocked}
          className="inline-flex w-full cursor-pointer items-center justify-center bg-ink px-7 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isLocked ? "Opening WhatsApp..." : "Continue on WhatsApp"}
        </button>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          Your message is sent only when you choose to send it in WhatsApp.
        </p>
      </div>
    </form>
  );
}
