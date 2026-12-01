import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/legal-page";
import { privacyPolicy } from "@/config/legal";
import { legalNav } from "@/config/nav";

export const metadata: Metadata = {
  title: privacyPolicy.label,
  description: privacyPolicy.metaDescription,
  alternates: { canonical: legalNav.privacy.href },
};

export default function PrivacyPage() {
  return <LegalPage content={privacyPolicy} />;
}
