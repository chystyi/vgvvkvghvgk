"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { serviceOptions, type ServiceKey } from "@/content/services";
import { LIMITS, validateLead, type LeadField, type LeadService } from "@/lib/lead";
import { readAttribution } from "@/lib/attribution";
import { trackLead } from "@/lib/analytics";
import { site } from "@/lib/site";
import { ContactLink } from "@/components/analytics/ContactLink";

type Status = "idle" | "submitting" | "success" | "error";
type Values = { name: string; contact: string; company: string; message: string; service: LeadService | "" };

export function LeadForm({ defaultService, placement }: { defaultService?: ServiceKey; placement: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", contact: "", company: "", message: "", service: defaultService ?? "" });
  const [errors, setErrors] = useState<Partial<Record<LeadField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const set = (k: keyof Values, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (attempted) {
      const r = validateLead(next);
      setErrors(r.ok ? {} : r.errors);
    }
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempted(true);
    setServerMessage(null);

    const check = validateLead(values);
    if (!check.ok) {
      setErrors(check.errors);
      const first = (["name", "contact", "service", "message"] as LeadField[]).find((f) => check.errors[f]);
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
          ...values,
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
        if (!data.spam) trackLead({ id: data.id, service: values.service || "unsure", source: "site_form" });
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
      <div className="flex min-h-[420px] flex-col justify-center rounded-xl border border-line bg-white p-8 md:p-10" aria-live="polite">
        <span className="flex size-10 items-center justify-center rounded-full bg-brand text-white" aria-hidden="true">
          ✓
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 text-[28px] leading-tight font-semibold tracking-[-0.03em] outline-none">
          Дякуємо, заявку отримано
        </h3>
        <p className="mt-3 max-w-[420px] text-[16px] leading-[1.6] text-muted">
          Ми зв’яжемося з вами в Telegram або за телефоном, щоб уточнити деталі задачі.
        </p>
        <div className="mt-8">
          <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_success`} className="btn-secondary">
            Написати нам у Telegram
          </ContactLink>
        </div>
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
      <p id={`${uid}-${k}-err`} className="mt-2 text-[13px] text-brand">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-xl border border-line bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-2 block text-[14px] font-medium">
            Ім’я
          </label>
          <input
            {...fieldProps("name")}
            className="field"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-contact`} className="mb-2 block text-[14px] font-medium">
            Telegram або телефон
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
          <label htmlFor={`${uid}-company`} className="mb-2 flex items-baseline justify-between text-[14px] font-medium">
            Компанія <span className="text-[13px] font-normal text-muted">необов’язково</span>
          </label>
          <input
            {...fieldProps("company")}
            className="field"
            autoComplete="organization"
            maxLength={LIMITS.company}
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
          />
        </div>

        <fieldset className="sm:col-span-2" aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
          <legend className="mb-2 text-[14px] font-medium">Напрям</legend>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((o, i) => {
              const checked = values.service === o.value;
              return (
                <label
                  key={o.value}
                  className={`relative cursor-pointer rounded-md border px-3 py-2 text-[14px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                    checked ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink/40"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${uid}-service`}
                    value={o.value}
                    checked={checked}
                    onChange={() => set("service", o.value)}
                    className="sr-only"
                    {...(i === 0 ? { "data-field": "service" } : {})}
                  />
                  {o.label}
                </label>
              );
            })}
          </div>
          {err("service")}
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="mb-2 block text-[14px] font-medium">
            Що ви хочете автоматизувати?
          </label>
          <textarea
            {...fieldProps("message")}
            className="field min-h-[120px] resize-y"
            rows={4}
            maxLength={LIMITS.message}
            placeholder="Наприклад: заявки з Instagram вручну переносимо в CRM, а менеджери дізнаються про них із запізненням."
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
          {err("message")}
        </div>

        {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-6 rounded-md border border-brand/40 bg-mist px-4 py-3 text-[14px] leading-[1.55]">
          {serverMessage ?? "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть нам напряму в "}
          {!serverMessage && (
            <ContactLink method="telegram" href={site.telegramUrl} placement={`${placement}_error`} className="font-medium underline underline-offset-4">
              Telegram
            </ContactLink>
          )}
          {!serverMessage && "."}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-primary h-12 px-6 disabled:opacity-60" disabled={status === "submitting"}>
          {status === "submitting" ? "Надсилаємо…" : "Надіслати заявку"}
        </button>
        <p className="max-w-[340px] text-[12.5px] leading-[1.5] text-muted">
          Надсилаючи форму, ви погоджуєтесь з{" "}
          <Link href="/polityka-konfidentsiinosti" className="underline underline-offset-2 hover:text-ink">
            політикою конфіденційності
          </Link>
          . Дані використовуємо лише для відповіді на заявку.
        </p>
      </div>
    </form>
  );
}
