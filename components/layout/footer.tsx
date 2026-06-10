import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";

const socials = Object.values(siteConfig.socials);

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-pretty text-foreground/60">
              {siteConfig.tagline}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-block text-foreground transition-colors hover:text-orange"
            >
              {siteConfig.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-sm font-medium text-foreground/50">Studio</h3>
            <ul className="mt-4 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-medium text-foreground/50">Follow</h3>
            <ul className="mt-4 space-y-3">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {social.label}{" "}
                    <span className="text-foreground/40">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-sm text-foreground/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Minimal by design. Smart by content.</p>
        </div>
      </Container>
    </footer>
  );
}
