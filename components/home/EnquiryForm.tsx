"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";

type Fields = { name: string; email: string; phone: string; destination: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", destination: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter an email like name@example.com.";
  if (f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").length !== 10)
    e.phone = "Enter a 10-digit mobile number.";
  return e;
}

/**
 * UI only for now. Like the current site, submitting opens WhatsApp with the
 * details filled in. TODO: also send to the enquiry backend once its endpoint is decided.
 */
export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | string>(null);

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    const text = [
      "Hi Roamers, I'd like a call back.",
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      fields.destination && `Destination: ${fields.destination}`,
      fields.message && `Message: ${fields.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(fields.name.split(" ")[0]);
    setFields(empty);
  };

  const input =
    "mt-2 w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-pine outline-none transition-colors placeholder:text-pine-500/70 focus:border-lagoon-600";
  const border = (k: keyof Fields) => (errors[k] ? "border-red-600" : "border-pine/10");

  if (sent) {
    return (
      <div className="flex min-h-[32rem] flex-col items-start justify-center rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-35px_rgba(12,53,66,0.6)] md:p-10" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-lagoon-50 text-lagoon-700">
          <Icon name="check" size={28} strokeWidth={2.4} />
        </span>
        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight">Almost done, {sent}.</h3>
        <p className="mt-3 max-w-sm text-lg leading-relaxed text-pine/75">
          WhatsApp has opened with your details. Send the message there and our team will call you back.
        </p>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="mt-8 font-bold text-lagoon-700 underline decoration-2 underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="enquiry-title"
      className="rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-35px_rgba(12,53,66,0.6)] sm:p-8 md:p-10"
    >
      <h3 id="enquiry-title" className="font-display text-3xl font-bold tracking-tight">
        Talk to our travel experts
      </h3>
      <p className="mt-2 text-pine/70">Tell us a little about the trip and we&apos;ll call you back.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {(
          [
            ["name", "Name", "text", "name", true],
            ["phone", "Mobile number", "tel", "tel", true],
            ["email", "Email", "email", "email", true],
            ["destination", "Where to?", "text", "off", false],
          ] as const
        ).map(([k, label, type, ac, required]) => (
          <div key={k} className={k === "email" || k === "destination" ? "sm:col-span-1" : ""}>
            <label htmlFor={`enq-${k}`} className="text-sm font-bold">
              {label}
              {!required && <span className="font-medium text-pine-500"> (optional)</span>}
            </label>
            <input
              id={`enq-${k}`}
              name={k}
              type={type}
              autoComplete={ac}
              inputMode={k === "phone" ? "tel" : undefined}
              value={fields[k]}
              onChange={set(k)}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? `enq-${k}-err` : undefined}
              placeholder={k === "destination" ? "Bali, Ladakh, anywhere" : undefined}
              className={`${input} ${border(k)}`}
            />
            {errors[k] && (
              <p id={`enq-${k}-err`} className="mt-1.5 text-sm font-semibold text-red-700">
                {errors[k]}
              </p>
            )}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="text-sm font-bold">
            Tell us about the trip <span className="font-medium text-pine-500">(optional)</span>
          </label>
          <textarea
            id="enq-message"
            name="message"
            rows={4}
            value={fields.message}
            onChange={set("message")}
            placeholder="Dates, how many people, budget"
            className={`${input} ${border("message")} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-pine px-6 py-4 font-bold text-white transition-transform hover:-translate-y-0.5"
      >
        <WhatsAppGlyph size={20} />
        Request a call back
      </button>
      <p className="mt-3 text-center text-sm text-pine-500">This opens WhatsApp with your details filled in.</p>
    </form>
  );
}
