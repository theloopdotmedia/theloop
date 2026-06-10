import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { ProjectCard } from "@/components/sections/project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { projects } from "@/config/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects from Loop — agentic systems, AI integrations, MCP servers, and AI products shipped for founders and teams.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Things we've built"
        description="A selection of AI systems and products we've designed and shipped. Details are illustrative placeholders, ready to be swapped for real case studies."
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 2) * 80}
              className="h-full"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Cta />
    </>
  );
}
