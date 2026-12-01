"use client";

import { useRef, useState } from "react";

import {
  contactForm,
  type ContactPayload,
  contactSteps,
  EMAIL_RE,
} from "@/config/contact";
import { siteConfig } from "@/config/site";

type Status = "idle" | "submitting" | "success" | "error";

const initial: ContactPayload = {
  name: "",
  email: "",
  company: "",
  brief: "",
  projectTypes: [],
  budget: "",
  timeline: "",
};

/**
 * State, per-step validation and submission for the contact form. The
 * payload shape matches /api/contact.
 */
export function useContactForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ContactPayload>(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [startedAt] = useState(() => Date.now());

  const current = contactSteps[step] ?? contactSteps[0];
  const last = step === contactSteps.length - 1;

  function update<K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K],
  ) {
    setData((prev) => ({ ...prev, [key]: value }));
    setError(null);
    setFieldErrors((prev) => {
      const { [key]: _removed, ...rest } = prev;
      return rest;
    });
  }

  function toggleType(type: string) {
    update(
      "projectTypes",
      data.projectTypes.includes(type)
        ? data.projectTypes.filter((t) => t !== type)
        : [...data.projectTypes, type],
    );
  }

  function validate(index: number) {
    const messages = contactForm.errors;
    if (index === 0 && data.projectTypes.length === 0)
      return messages.projectTypes;
    if (index === 1 && !data.budget) return messages.budget;
    if (index === 2 && !data.timeline) return messages.timeline;
    if (index === 3) {
      const errors: Record<string, string> = {};
      if (!data.name.trim()) errors.name = messages.name;
      if (!EMAIL_RE.test(data.email.trim())) errors.email = messages.email;
      if (!data.brief.trim()) errors.brief = messages.brief;
      setFieldErrors(errors);
      if (Object.keys(errors).length) return messages.fields;
    }
    return null;
  }

  function goTo(index: number) {
    setStep(index);
    setError(null);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = validate(step);
    if (problem) {
      setError(problem);
      return;
    }
    if (!last) {
      goTo(step + 1);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Elapsed time, not a timestamp, so client clock skew doesn't matter.
        body: JSON.stringify({
          ...data,
          website: new FormData(event.currentTarget).get("website"),
          elapsedMs: Date.now() - startedAt,
        }),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(payload?.error ?? contactForm.errors.generic);
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : contactForm.errors.fallback(siteConfig.email),
      );
    }
  }

  function reset() {
    setData(initial);
    setStatus("idle");
    setStep(0);
  }

  return {
    step,
    current,
    last,
    data,
    status,
    error,
    fieldErrors,
    headingRef,
    update,
    toggleType,
    goTo,
    handleSubmit,
    reset,
  };
}
