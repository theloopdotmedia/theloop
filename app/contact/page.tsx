import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { CopyEmail } from "@/components/ui/copy-email";
import { LiveClock } from "@/components/ui/live-clock";
import { StatusDot } from "@/components/ui/status-dot";
import { contactPage } from "@/config/contact";
import { siteConfig, socials } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: contactPage.label,
  description: contactPage.metaDescription(siteConfig.replyTime),
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        label={contactPage.label}
        meta={<StatusDot>{siteConfig.status}</StatusDot>}
        title={contactPage.title}
      />

      <section className="pb-24 sm:pb-36">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="grid content-start gap-10 lg:col-span-4 lg:col-start-9">
              <div className="grid gap-3 border-t border-border pt-4">
                <p className="label text-muted">{contactPage.email}</p>
                <CopyEmail linkClassName="text-xl font-medium tracking-[-0.02em]" />
              </div>
              <div className="grid gap-3 border-t border-border pt-4">
                <p className="label text-muted">{contactPage.replyTime}</p>
                <p className="text-lg">
                  {contactPage.within} {siteConfig.replyTime}
                  <span aria-hidden className="stop" />
                </p>
              </div>
              <div className="grid gap-3 border-t border-border pt-4">
                <p className="label text-muted">{contactPage.studio}</p>
                <p className="text-lg">
                  {siteConfig.location.city}, {siteConfig.location.country}
                </p>
                <LiveClock className="label text-muted" />
              </div>
              <div className="grid gap-3 border-t border-border pt-4">
                <p className="label text-muted">{contactPage.elsewhere}</p>
                <ul className="grid gap-2">
                  {socials.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-baseline justify-between gap-4 transition-colors hover:text-accent"
                      >
                        {social.label}
                        <span className="label text-dim">{social.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
