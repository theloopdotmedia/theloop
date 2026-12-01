"use client";

import "./globals.css";

import { ErrorView } from "@/components/sections/error-view";
import { fontVariables } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";

/**
 * Last resort when the root layout itself fails. It replaces that layout, so
 * it brings its own html, fonts and theme, but no header or footer.
 */
export default function GlobalError(
  props: React.ComponentProps<typeof ErrorView>,
) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <main className="flex-1">
          <ErrorView {...props} />
        </main>
      </body>
    </html>
  );
}
