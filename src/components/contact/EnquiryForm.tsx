"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildContactMessage, buildWhatsAppLink } from "@/lib/whatsapp";

type FormValues = {
  name: string;
  piece: string;
  message: string;
};

type EnquiryFormProps = {
  pieces: string[];
};

const inputClass =
  "mt-2 block w-full border border-line bg-transparent px-4 py-3 text-base text-ink aria-invalid:border-red-800";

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
      <label htmlFor={id} className="text-sm">
        {label}
        {optional && <span className="text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ pieces }: EnquiryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onTouched",
    defaultValues: { name: "", piece: "", message: "" },
  });

  const [prepared, setPrepared] = useState<{
    text: string;
    href: string;
  } | null>(null);
  const readyHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prepared) readyHeading.current?.focus();
  }, [prepared]);

  const onSubmit = (values: FormValues) => {
    const text = buildContactMessage(values);
    setPrepared({ text, href: buildWhatsAppLink(text) });
  };

  if (prepared) {
    return (
      <div className="border border-line p-6 md:p-8">
        <h3
          ref={readyHeading}
          tabIndex={-1}
          className="font-serif text-2xl focus:outline-none"
        >
          Your message is ready
        </h3>
        <p className="mt-3 text-sm text-muted">
          It has not been sent yet. Open WhatsApp and press send to deliver it
          to us.
        </p>
        <p className="mt-5 whitespace-pre-line border-l-2 border-brass bg-stone/60 p-4 text-sm leading-relaxed">
          {prepared.text}
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <WhatsAppButton href={prepared.href}>Open WhatsApp</WhatsAppButton>
          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="inline-flex items-center justify-center border border-ink px-7 py-4 text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field id="name" label="Your name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
          {...register("name", {
            required: "Please enter your name.",
            validate: (value) =>
              value.trim().length >= 2 ||
              "Please enter your name (at least 2 characters).",
          })}
        />
      </Field>

      <Field id="piece" label="Which piece?" optional>
        <select id="piece" className={inputClass} {...register("piece")}>
          <option value="">General question</option>
          {pieces.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Your message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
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
      </Field>

      <div>
        <button
          type="submit"
          className="inline-flex items-center justify-center bg-ink px-7 py-4 text-xs uppercase tracking-widest text-ivory transition-colors hover:bg-brass"
        >
          Prepare message
        </button>
        <p className="mt-3 text-xs text-muted">
          Nothing is sent from this page. Your message opens in WhatsApp.
        </p>
      </div>
    </form>
  );
}