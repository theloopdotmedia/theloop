import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Loop what you want to build. Share a brief and we'll reply within two business days.",
};

const socials = Object.values(siteConfig.socials);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        description="Share a few details about your project and we'll get back to you within two business days. Prefer email? Reach us directly below."
      />

      <Container className="py-16 sm:py-24">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal as="aside" delay={120} className="space-y-10">
            <div>
              <h2 className="text-sm font-medium tracking-wide text-orange">
                Direct
              </h2>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-3 block text-xl font-medium transition-colors hover:text-orange"
              >
                {siteConfig.email}
              </a>
            </div>

            <div>
              <h2 className="text-sm font-medium tracking-wide text-orange">
                Elsewhere
              </h2>
              <ul className="mt-3 space-y-3">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 border-b border-border py-2 transition-colors hover:border-border-strong"
                    >
                      <span className="text-foreground/80 transition-colors group-hover:text-foreground">
                        {social.label}
                      </span>
                      <span className="text-sm text-foreground/40">
                        {social.handle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-pretty text-foreground/50">
              {siteConfig.tagline}
            </p>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
