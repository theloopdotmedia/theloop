import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { WorkIndex } from "@/components/sections/work-index";
import { Container } from "@/components/ui/container";
import { projects } from "@/config/projects";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects from Loop: agentic systems, AI integrations, MCP servers, products and brands designed and shipped for founders and teams.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Work"
        meta={`${pad(projects.length)} projects`}
        title={[{ text: "Things we've" }, { text: "built", tone: "dim" }]}
        description="AI systems, products and brands we've designed and shipped. Filter by discipline, or switch to the grid to see the work."
      />
      <section className="pb-24 sm:pb-36">
        <Container>
          <WorkIndex projects={projects} />
          <p className="mt-8 label text-dim">
            Names and details are illustrative.
          </p>
        </Container>
      </section>
      <Cta />
    </>
  );
}
