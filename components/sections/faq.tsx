import { Reveal } from "@/components/motion/reveal";
import type { Faq } from "@/config/studio";

/**
 * Numbered FAQ built on native <details>, so it works without JavaScript and
 * with keyboard and screen readers out of the box.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Reveal as="div" className="border-b border-border">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="group border-t border-border [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[4rem_1fr_auto] sm:py-8">
            <span className="label text-accent">
              {(index + 1).toString().padStart(2, "0")}
            </span>
            <span className="text-[clamp(1.25rem,2.2vw,1.875rem)] leading-[1.15] font-medium tracking-[-0.03em] transition-colors group-hover:text-foreground">
              {item.question}
            </span>
            <span
              aria-hidden
              className="relative h-4 w-4 self-center text-muted"
            >
              <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
              <span className="absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-300 ease-out-expo group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-[60ch] pb-8 pl-[4rem] text-lg text-pretty text-muted sm:pl-[5rem]">
            {item.answer}
          </p>
        </details>
      ))}
    </Reveal>
  );
}
