import Link from "next/link";

import { StatusPage } from "@/components/sections/status-page";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";
import { mainNav } from "@/config/nav";
import { notFound, ui } from "@/config/ui";
import { pad } from "@/lib/utils";

/** 404: "4o4" with the orbiting mark as the zero, plus the main pages. */
export default function NotFound() {
  return (
    <StatusPage
      label={notFound.label}
      meta={notFound.meta}
      title={notFound.title}
      body={notFound.body}
      actions={
        <>
          <Button href="/">{notFound.home}</Button>
          <Button href="/work" variant="secondary">
            {ui.seeWork}
          </Button>
        </>
      }
      art={
        <p className="flex items-center display-xl tabular-nums">
          4{/* Sized so the o's height matches the digits' cap height. */}
          <Mark
            orbit
            className="-mr-[0.05em] ml-[0.01em] h-[0.86em] w-auto text-foreground"
          />
          4
        </p>
      }
    >
      <nav aria-labelledby="suggestions-title">
        <p id="suggestions-title" className="label text-muted">
          {notFound.suggestions}
        </p>
        <ul className="mt-5 hairline-grid sm:grid-cols-2 lg:grid-cols-4">
          {mainNav.map((item, i) => (
            <li key={item.href} className="bg-background">
              <Link
                href={item.href}
                className="group flex items-baseline justify-between gap-4 p-6 transition-colors hover:bg-surface"
              >
                <span className="flex items-baseline gap-4">
                  <span className="label text-accent">{pad(i + 1)}</span>
                  <span className="text-2xl font-medium tracking-[-0.03em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                    {item.label}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="text-dim transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </StatusPage>
  );
}
