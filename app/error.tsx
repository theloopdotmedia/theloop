"use client";

import { ErrorView } from "@/components/sections/error-view";

/** Catches errors in any page below the root layout. */
export default function ErrorPage(
  props: React.ComponentProps<typeof ErrorView>,
) {
  return <ErrorView {...props} />;
}
