import { NextResponse } from "next/server";

import {
  contactApi,
  contactForm,
  contactLimits,
  type ContactPayload,
  EMAIL_RE,
  MIN_FILL_MS,
  projectTypeOptions,
} from "@/config/contact";
import { siteConfig } from "@/config/site";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

type ContactRequest = Partial<ContactPayload> & {
  website?: unknown;
  elapsedMs?: unknown;
};

const fits = (value: unknown, max: number) =>
  value === undefined || (typeof value === "string" && value.length <= max);

function isValid(body: ContactRequest): body is ContactPayload {
  const { name, email, company, brief, budget, timeline, projectTypes } = body;
  return Boolean(
    name?.trim() &&
    email?.trim() &&
    EMAIL_RE.test(email) &&
    brief?.trim() &&
    fits(name, contactLimits.name) &&
    fits(email, contactLimits.email) &&
    fits(company, contactLimits.company) &&
    fits(brief, contactLimits.brief) &&
    fits(budget, contactLimits.choice) &&
    fits(timeline, contactLimits.choice) &&
    (projectTypes === undefined ||
      (Array.isArray(projectTypes) &&
        projectTypes.length <= projectTypeOptions.length &&
        projectTypes.every((type) => fits(type, contactLimits.choice)))),
  );
}

/** A filled honeypot or an inhumanly fast submission. */
function isBot({ website, elapsedMs }: ContactRequest) {
  return (
    Boolean(website) || typeof elapsedMs !== "number" || elapsedMs < MIN_FILL_MS
  );
}

/**
 * Sends the enquiry through EmailJS's REST API. Called server-side so the
 * private key never reaches the browser and validation can't be bypassed.
 */
async function sendEmail(body: ContactPayload) {
  const {
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    EMAILJS_PUBLIC_KEY,
    EMAILJS_PRIVATE_KEY,
  } = process.env;

  if (
    !EMAILJS_SERVICE_ID ||
    !EMAILJS_TEMPLATE_ID ||
    !EMAILJS_PUBLIC_KEY ||
    !EMAILJS_PRIVATE_KEY
  ) {
    throw new Error("[contact] EmailJS env vars are not set");
  }

  const res = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      accessToken: EMAILJS_PRIVATE_KEY,
      template_params: {
        name: body.name.trim(),
        email: body.email.trim(),
        company: body.company?.trim() || "—",
        project_types: body.projectTypes.join(", ") || "—",
        budget: body.budget || "—",
        timeline: body.timeline || "—",
        brief: body.brief.trim(),
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`[contact] EmailJS ${res.status}: ${await res.text()}`);
  }
}

/**
 * Contact form endpoint. Drops bots, validates the payload and emails it via
 * EmailJS.
 */
export async function POST(request: Request) {
  let body: ContactRequest;

  try {
    body = (await request.json()) as ContactRequest;
  } catch {
    return NextResponse.json(
      { error: contactApi.invalidJson },
      { status: 400 },
    );
  }

  // Fake success so bots get no signal to adapt to.
  if (isBot(body)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!isValid(body)) {
    return NextResponse.json({ error: contactApi.invalid }, { status: 422 });
  }

  try {
    await sendEmail({ ...body, projectTypes: body.projectTypes ?? [] });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: contactForm.errors.fallback(siteConfig.email) },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
