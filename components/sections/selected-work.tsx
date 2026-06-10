import { ProjectCard } from "@/components/sections/project-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { featuredProjects } from "@/config/projects";

export function SelectedWork() {
  return (
    <Section className="border-t border-border">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow="Selected work"
          title="Recent projects"
          description="A few of the systems we've designed and shipped. Names and details are illustrative."
        />
        <Button href="/work" variant="secondary" className="shrink-0">
          All work
        </Button>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 80} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
