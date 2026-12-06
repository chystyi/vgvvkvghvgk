"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { ServiceKey } from "@/content/services";
import { LIMITS, validateLead, type LeadField } from "@/lib/lead";
import { readAttribution } from "@/lib/attribution";
import { trackLead } from "@/lib/analytics";
import { site } from "@/lib/site";
import { ContactLink } from "@/components/analytics/ContactLink";
import { Arrow } from "@/components/ui/Arrow";

type Status = "idle" | "submitting" | "success" | "error";
type Values = { name: string; contact: string; message: string };
const FIELDS: LeadField[] = ["name", "contact", "message"];

/**
 * First-contact form: three visible fields. The service comes from the page
 * (service landing pages) and is never asked. Designed for the dark contact
 * section; works on white too.
 */
export function LeadForm({ service, placement }: { service?: ServiceKey; placement: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", contact: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<LeadField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const payload = (v: Values) => ({ ...v, service: service ?? "unsure" });

  const set = (k: keyof Values, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (attempted) {
      const r = validateLead(payload(next));
      setErrors(r.ok ? {} : r.errors);
    }
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempted(true);
    setServerMessage(null);

    const check = validateLead(payload(values));
    if (!check.ok) {
      setErrors(check.errors);
      const first = FIELDS.find((f) => check.errors[f]);
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...payload(values),
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
          page: window.location.pathname,
          attribution: readAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        spam?: boolean;
        fields?: Partial<Record<LeadField, string>>;
        message?: string;
      };
      if (res.ok && data.ok && data.id) {
        if (!data.spam) trackLead({ id: data.id, service: service ?? "unsure", source: "site_form" });
        setStatus("success");
        return;
      }
      if (data.fields) setErrors(data.fields);
      setServerMessage(data.message ?? null);
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[320px] flex-col justify-end" aria-live="polite">
        <span className="block size-6 bg-brand" aria-hidden="true" />
        <p ref={successRef} tabIndex={-1} className="mt-8 text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.04em] outline-none">
          Дякуємо. Заявку отримано.
        </p>
        <p className="mt-4 max-w-[420px] text-[16px] leading-[1.6] opacity-60">Ми зв’яжемося з вами найближчим часом.</p>
      </div>
    );
  }

  const fieldProps = (k: LeadField) => ({
    id: `${uid}-${k}`,
    name: k,
    "data-field": k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const err = (k: LeadField) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="form-error mt-2 text-[13px]">
        {errors[k]}
      </p>
    ) : null;

  const label = "block text-[14px] opacity-60";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative">
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            Ваше ім’я
          </label>
          <input {...fieldProps("name")} className="field" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-contact`} className={label}>
            Telegram або номер телефону
          </label>
          <input
            {...fieldProps("contact")}
            className="field"
            autoComplete="tel"
            inputMode="text"
            placeholder="@username або +380…"
            maxLength={LIMITS.contact}
            value={values.contact}
            onChange={(e) => set("contact", e.target.value)}
          />
          {err("contact")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={label}>
            Коротко про завдання
          </label>
          <textarea
            {...fieldProps("message")}
            className="field min-h-[96px] resize-none"
            rows={3}
            maxLength={LIMITS.message}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
          {err("message")}
        </div>
      </div>

      {/* Honeypot: off-screen, hidden from assistive technology, skipped by keyboard. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="form-error mt-8 text-[14px] leading-[1.55]">
          {serverMessage ?? "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть нам у "}
          {!serverMessage && (
            <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_error`} className="font-medium underline underline-offset-4">
              Telegram
            </ContactLink>
          )}
          {!serverMessage && "."}
        </p>
      )}

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="form-submit btn h-13 px-7 disabled:opacity-60" disabled={status === "submitting"}>
          {status === "submitting" ? "Надсилаємо…" : "Надіслати заявку"}
          {status !== "submitting" && <Arrow />}
        </button>
        <p className="max-w-[300px] text-[13px] leading-[1.5] opacity-60">
          Надсилаючи заявку, ви погоджуєтесь з{" "}
          <Link href="/polityka-konfidentsiinosti" className="underline underline-offset-2">
            політикою конфіденційності
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
