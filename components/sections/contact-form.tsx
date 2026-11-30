"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Chip, FieldWrap, Input, Textarea } from "@/components/ui/field";
import { Mark } from "@/components/ui/logo";
import {
  budgetOptions,
  type ContactPayload,
  projectTypeOptions,
  timelineOptions,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const steps = [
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
 * Four short steps instead of one long form: project type, budget, timeline,
 * then details. Each step validates before moving on; the payload shape
 * matches /api/contact.
 */
export function ContactForm() {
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

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-start gap-8 rounded-md border border-border bg-surface p-8 sm:p-12"
        role="status"
      >
        <Mark orbit draw className="w-20 text-foreground" />
        <h2 className="display-sm">
          Thanks, {data.name.split(" ")[0]}.{" "}
          <span className="text-dim">We&apos;re on it</span>
          <span aria-hidden className="stop" />
        </h2>
        <p className="max-w-[46ch] text-lg text-pretty text-muted">
          Your brief landed with us. Expect a reply at {data.email} within{" "}
          {siteConfig.replyTime}.
        </p>
        <Button
          variant="secondary"
          arrow="none"
          onClick={() => {
            setData(initial);
            setStatus("idle");
            setStep(0);
          }}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-10">
      {/* Progress */}
      <div className="grid gap-3">
        <div className="flex justify-between label text-muted">
          <span>
            Step {step + 1} <span className="text-dim">of {steps.length}</span>
          </span>
          <span>{current.hint}</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5" aria-hidden>
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={cn(
                "h-0.5 rounded-full transition-colors duration-500",
                i <= step ? "bg-signal" : "bg-border-strong",
              )}
            />
          ))}
        </div>
      </div>

      <fieldset
        className="grid gap-8"
        aria-describedby={error ? "form-error" : undefined}
      >
        <legend className="contents">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="display-sm outline-none"
          >
            {current.title}
          </h2>
        </legend>

        {step === 0 ? (
          <div className="flex flex-wrap gap-2.5">
            {projectTypeOptions.map((option) => (
              <Chip
                key={option}
                type="checkbox"
                name="projectTypes"
                value={option}
                checked={data.projectTypes.includes(option)}
                onChange={() => toggleType(option)}
              >
                {option}
              </Chip>
            ))}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="flex flex-wrap gap-2.5">
            {budgetOptions.map((option) => (
              <Chip
                key={option}
                type="radio"
                name="budget"
                value={option}
                checked={data.budget === option}
                onChange={() => update("budget", option)}
              >
                {option}
              </Chip>
            ))}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-wrap gap-2.5">
            {timelineOptions.map((option) => (
              <Chip
                key={option}
                type="radio"
                name="timeline"
                value={option}
                checked={data.timeline === option}
                onChange={() => update("timeline", option)}
              >
                {option}
              </Chip>
            ))}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="grid gap-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <FieldWrap
                label="Name"
                htmlFor="name"
                required
                error={fieldErrors.name}
              >
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={data.name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  onChange={(e) => update("name", e.target.value)}
                />
              </FieldWrap>
              <FieldWrap
                label="Email"
                htmlFor="email"
                required
                error={fieldErrors.email}
              >
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={data.email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  onChange={(e) => update("email", e.target.value)}
                />
              </FieldWrap>
            </div>
            <FieldWrap
              label="Company or project"
              htmlFor="company"
              hint="Where you work, or the working name of what you're building."
            >
              <Input
                id="company"
                name="company"
                autoComplete="organization"
                value={data.company}
                onChange={(e) => update("company", e.target.value)}
              />
            </FieldWrap>
            <FieldWrap
              label="What do you want to build?"
              htmlFor="brief"
              required
              error={fieldErrors.brief}
              hint="The problem, the users, and where AI fits in."
            >
              <Textarea
                id="brief"
                name="brief"
                value={data.brief}
                aria-invalid={Boolean(fieldErrors.brief)}
                onChange={(e) => update("brief", e.target.value)}
              />
            </FieldWrap>
          </div>
        ) : null}
      </fieldset>

      {error ? (
        <p id="form-error" role="alert" className="text-accent">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <button
          type="button"
          onClick={() => goTo(step - 1)}
          disabled={step === 0}
          className="label text-muted transition-colors hover:text-foreground disabled:invisible"
        >
          ← Back
        </button>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {last
            ? status === "submitting"
              ? "Sending…"
              : "Send brief"
            : "Continue"}
        </Button>
      </div>
    </form>
  );
}
