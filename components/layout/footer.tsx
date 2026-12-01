import Link from "next/link";

import { BackToTop } from "@/components/layout/back-to-top";
import { CookieSettings } from "@/components/layout/cookie-settings";
import { Container } from "@/components/ui/container";
import { CopyEmail } from "@/components/ui/copy-email";
import { LiveClock } from "@/components/ui/live-clock";
import { Wordmark } from "@/components/ui/logo";
import { StatusDot } from "@/components/ui/status-dot";
import { legalNav, mainNav } from "@/config/nav";
import { siteConfig, socials } from "@/config/site";
import { ui } from "@/config/ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background pt-20 sm:pt-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-muted">{ui.footer.contactLabel}</p>
            <CopyEmail
              className="mt-5"
              linkClassName="text-[clamp(1.75rem,3.6vw,3.25rem)] leading-none font-medium tracking-[-0.045em]"
            />
            <p className="mt-6 max-w-sm text-muted">
              {ui.footer.contactBody} {siteConfig.replyTime}.
            </p>
          </div>

          <nav aria-label={ui.landmarks.footer} className="lg:col-span-2">
            <p className="label text-muted">{ui.footer.sitemap}</p>
            <ul className="mt-5 grid gap-2.5">
              <li>
                <Link href="/" className="transition-colors hover:text-accent">
                  {ui.footer.home}
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="label text-muted">{ui.footer.follow}</p>
            <ul className="mt-5 grid gap-2.5">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    {social.label}
                    <span
                      aria-hidden
                      className="text-dim transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label text-muted">{ui.footer.studio}</p>
            <ul className="mt-5 grid gap-2.5">
              <li>
                {siteConfig.location.city}, {siteConfig.location.country}
              </li>
              <li>
                <LiveClock className="text-muted" />
              </li>
              <li className="text-muted">
                <StatusDot>{siteConfig.status}</StatusDot>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Edge-to-edge wordmark — the dot keeps riding the loop. */}
      <div className="mt-20 px-4 sm:mt-28 sm:px-8 lg:px-10" aria-hidden>
        <Wordmark
          orbit
          className="mx-auto w-full max-w-page text-foreground"
          title=""
        />
      </div>

      <Container>
        <div className="mt-8 flex flex-col gap-3 border-t border-border py-6 label text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}.{" "}
            {ui.footer.signoff[0]}
          </p>
          <p className="hidden md:block">{ui.footer.signoff[1]}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {Object.values(legalNav).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <CookieSettings />
            <BackToTop />
          </div>
        </div>
      </Container>
    </footer>
  );
}
