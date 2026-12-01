"use client";

import { useRef, useState } from "react";

import { type ContactPayload, EMAIL_RE } from "@/config/contact";
import { siteConfig } from "@/config/site";

type Status = "idle" | "submitting" | "success" | "error";

export const steps = [
  { id: "type", title: "What are we building?", hint: "Pick all that apply." },
  { id: "budget", title: "What's the budget?", hint: "A rough range is fine." },
  {
    id: "timeline",
    title: "When do you need it?",
    hint: "We'll be honest about what fits.",
  },
  {
    id: "details",
    title: "Tell us about it.",
    hint: "A few sentences is plenty.",
  },
] as const;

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

  const current = steps[step] ?? steps[0];
  const last = step === steps.length - 1;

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
    if (index === 0 && data.projectTypes.length === 0)
      return "Pick at least one option.";
    if (index === 1 && !data.budget) return "Pick a range, or “Not sure yet”.";
    if (index === 2 && !data.timeline) return "Pick a timeline.";
    if (index === 3) {
      const errors: Record<string, string> = {};
      if (!data.name.trim()) errors.name = "Add your name.";
      if (!EMAIL_RE.test(data.email.trim()))
        errors.email = "Add an email we can reply to, like you@company.com.";
      if (!data.brief.trim())
        errors.brief = "Tell us a little about the project.";
      setFieldErrors(errors);
      if (Object.keys(errors).length) return "Check the highlighted fields.";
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
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(payload?.error ?? "Something went wrong. Try again.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Email us at ${siteConfig.email}.`,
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
