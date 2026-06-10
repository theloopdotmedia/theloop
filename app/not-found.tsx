import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { Display } from "@/components/ui/typography";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <LogoMark className="h-12 w-12 text-orange" />
      <Display as="h1" className="mt-8 text-6xl sm:text-7xl">
        Lost the loop
      </Display>
      <p className="mt-4 max-w-md text-pretty text-foreground/70">
        This page doesn&apos;t exist — or it moved. Let&apos;s get you back on
        track.
      </p>
      <Button href="/" className="mt-8">
        Back home
      </Button>
    </Container>
  );
}
