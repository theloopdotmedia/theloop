import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/legal-page";
import { termsOfUse } from "@/config/legal";
import { legalNav } from "@/config/nav";

export const metadata: Metadata = {
  title: termsOfUse.label,
  description: termsOfUse.metaDescription,
  alternates: { canonical: legalNav.terms.href },
};

export default function TermsPage() {
  return <LegalPage content={termsOfUse} />;
}
