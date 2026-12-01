"use client";

import { Button } from "@/components/ui/button";
import { Chip, FieldWrap, Input, Textarea } from "@/components/ui/field";
import { Mark } from "@/components/ui/logo";
import {
  budgetOptions,
  contactForm,
  contactLimits,
  contactSteps,
  projectTypeOptions,
  timelineOptions,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { useContactForm } from "@/lib/use-contact-form";
import { cn } from "@/lib/utils";

/**
 * Four short steps instead of one long form: project type, budget, timeline,
 * then details. Each step validates before moving on.
 */
export function ContactForm() {
  const {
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
  } = useContactForm();

  // The three pick-one-or-more steps differ only in their options and binding.
  const choices = [
    {
      name: "projectTypes",
      type: "checkbox",
      options: projectTypeOptions,
      checked: (option: string) => data.projectTypes.includes(option),
      choose: toggleType,
    },
    {
      name: "budget",
      type: "radio",
      options: budgetOptions,
      checked: (option: string) => data.budget === option,
      choose: (option: string) => update("budget", option),
    },
    {
      name: "timeline",
      type: "radio",
      options: timelineOptions,
      checked: (option: string) => data.timeline === option,
      choose: (option: string) => update("timeline", option),
    },
  ] as const;
  const choice = choices[step];
  const submitLabel = !last
    ? contactForm.next
    : status === "submitting"
      ? contactForm.submitting
      : contactForm.submit;

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-start gap-8 card p-8 sm:p-12"
        role="status"
      >
        <Mark orbit draw className="w-20 text-foreground" />
        <h2 className="display-sm">
          {contactForm.success.title(data.name.split(" ")[0] ?? "")}{" "}
          <span className="text-dim">{contactForm.success.titleRest}</span>
          <span aria-hidden className="stop" />
        </h2>
        <p className="max-w-[46ch] text-lg text-pretty text-muted">
          {contactForm.success.body(data.email, siteConfig.replyTime)}
        </p>
        <Button variant="secondary" arrow="none" onClick={reset}>
          {contactForm.success.again}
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
            {contactForm.progress.step} {step + 1}{" "}
            <span className="text-dim">
              {contactForm.progress.of} {contactSteps.length}
            </span>
          </span>
          <span>{current.hint}</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5" aria-hidden>
          {contactSteps.map((s, i) => (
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

        {choice ? (
          <div className="flex flex-wrap gap-2.5">
            {choice.options.map((option) => (
              <Chip
                key={option}
                type={choice.type}
                name={choice.name}
                value={option}
                checked={choice.checked(option)}
                onChange={() => choice.choose(option)}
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
                label={contactForm.fields.name.label}
                htmlFor="name"
                required
                error={fieldErrors.name}
              >
                <Input
                  id="name"
                  name="name"
                  maxLength={contactLimits.name}
                  autoComplete="name"
                  value={data.name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  onChange={(e) => update("name", e.target.value)}
                />
              </FieldWrap>
              <FieldWrap
                label={contactForm.fields.email.label}
                htmlFor="email"
                required
                error={fieldErrors.email}
              >
                <Input
                  id="email"
                  name="email"
                  maxLength={contactLimits.email}
                  type="email"
                  autoComplete="email"
                  value={data.email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  onChange={(e) => update("email", e.target.value)}
                />
              </FieldWrap>
            </div>
            <FieldWrap
              label={contactForm.fields.company.label}
              htmlFor="company"
              hint={contactForm.fields.company.hint}
            >
              <Input
                id="company"
                name="company"
                maxLength={contactLimits.company}
                autoComplete="organization"
                value={data.company}
                onChange={(e) => update("company", e.target.value)}
              />
            </FieldWrap>
            <FieldWrap
              label={contactForm.fields.brief.label}
              htmlFor="brief"
              required
              error={fieldErrors.brief}
              hint={contactForm.fields.brief.hint}
            >
              <Textarea
                id="brief"
                name="brief"
                maxLength={contactLimits.brief}
                value={data.brief}
                aria-invalid={Boolean(fieldErrors.brief)}
                onChange={(e) => update("brief", e.target.value)}
              />
            </FieldWrap>
          </div>
        ) : null}
      </fieldset>

      {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
      <div aria-hidden className="sr-only">
        <label htmlFor="website">{contactForm.fields.honeypot.label}</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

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
          {contactForm.back}
        </button>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
