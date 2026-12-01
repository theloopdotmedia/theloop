import { NextResponse } from "next/server";

import {
  contactApi,
  contactForm,
  type ContactPayload,
  EMAIL_RE,
} from "@/config/contact";
import { siteConfig } from "@/config/site";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

function isValid(body: Partial<ContactPayload>): body is ContactPayload {
  return Boolean(
    body.name?.trim() &&
    body.email?.trim() &&
    EMAIL_RE.test(body.email) &&
    body.brief?.trim() &&
    (body.projectTypes === undefined || Array.isArray(body.projectTypes)),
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

/** Contact form endpoint. Validates the payload and emails it via EmailJS. */
export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { error: contactApi.invalidJson },
      { status: 400 },
    );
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
