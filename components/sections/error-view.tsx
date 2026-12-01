"use client";

import { useEffect } from "react";

import { StatusPage } from "@/components/sections/status-page";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";
import { errorPage } from "@/config/ui";

interface ErrorViewProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * The error page body, shared by app/error.tsx and app/global-error.tsx.
 * The digest is Next's server-side reference, so a visitor can quote it.
 */
export function ErrorView({ error, reset }: ErrorViewProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      label={errorPage.label}
      meta={error.digest ? errorPage.reference(error.digest) : undefined}
      title={errorPage.title}
      body={errorPage.body}
      actions={
        <>
          <Button arrow="none" onClick={reset}>
            {errorPage.retry}
          </Button>
          <Button href="/" variant="secondary">
            {errorPage.home}
          </Button>
        </>
      }
      art={
        <Mark
          fall
          className="w-24 text-foreground sm:w-32 lg:w-full lg:max-w-[16rem]"
        />
      }
    />
  );
}
