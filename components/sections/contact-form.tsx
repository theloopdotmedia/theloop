"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldWrap, Input, Select, Textarea } from "@/components/ui/field";
import { budgetOptions, timelineOptions } from "@/config/contact";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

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
        throw new Error(payload?.error ?? "Something went wrong.");
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <h3 className="text-2xl font-semibold tracking-tight">
          Thanks — we&apos;re on it.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-pretty text-foreground/70">
          Your brief landed with us. Expect a reply within two business days.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FieldWrap label="Name" htmlFor="name" required>
          <Input id="name" name="name" autoComplete="name" required />
        </FieldWrap>
        <FieldWrap label="Email" htmlFor="email" required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </FieldWrap>
      </div>

      <FieldWrap
        label="Company or project"
        htmlFor="company"
        hint="Where you work, or the working name of what you're building."
      >
        <Input id="company" name="company" autoComplete="organization" />
      </FieldWrap>

      <FieldWrap
        label="What do you want to build?"
        htmlFor="brief"
        required
        hint="A few sentences on the problem, the users, and where AI fits in."
      >
        <Textarea id="brief" name="brief" required />
      </FieldWrap>

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldWrap label="Budget" htmlFor="budget">
          <Select id="budget" name="budget" defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FieldWrap>
        <FieldWrap label="Timeline" htmlFor="timeline">
          <Select id="timeline" name="timeline" defaultValue="">
            <option value="" disabled>
              Select a timeline
            </option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FieldWrap>
      </div>

      {status === "error" && error ? (
        <p role="alert" className="text-sm text-orange">
          {error}
        </p>
      ) : null}

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send brief"}
        </Button>
        <p className="text-sm text-foreground/40">
          We reply within two business days.
        </p>
      </div>
    </form>
  );
}
