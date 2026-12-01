import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/legal-page";
import { termsOfUse } from "@/config/legal";
import { legalNav } from "@/config/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: termsOfUse.label,
  description: termsOfUse.metaDescription,
  path: legalNav.terms.href,
});

export default function TermsPage() {
  return <LegalPage content={termsOfUse} />;
}
