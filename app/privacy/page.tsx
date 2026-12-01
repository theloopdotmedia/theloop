import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/legal-page";
import { privacyPolicy } from "@/config/legal";
import { legalNav } from "@/config/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: privacyPolicy.label,
  description: privacyPolicy.metaDescription,
  path: legalNav.privacy.href,
});

export default function PrivacyPage() {
  return <LegalPage content={privacyPolicy} />;
}
