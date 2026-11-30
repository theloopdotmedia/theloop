import { NextResponse } from "next/server";

import type { ContactPayload } from "@/config/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
 * Contact form endpoint. Validates the payload and acknowledges receipt.
 *
 * Wiring to a real destination (email provider, CRM, Slack) goes here — the
 * shape of `ContactPayload` is stable, so the client never needs to change.
 */
export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!isValid(body)) {
    return NextResponse.json(
      { error: "Please provide your name, a valid email, and a brief." },
      { status: 422 },
    );
  }

  // TODO: forward to an email provider / CRM. Logged for now in development.
  if (process.env.NODE_ENV !== "production") {
    console.warn("[contact] new enquiry:", {
      name: body.name,
      email: body.email,
      company: body.company,
      projectTypes: body.projectTypes,
      budget: body.budget,
      timeline: body.timeline,
    });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
