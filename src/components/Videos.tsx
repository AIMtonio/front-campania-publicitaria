import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { VideoCard } from "./VideoCard";
import { videos } from "@/data/content";

export function Videos() {
  return (
    <section id="videos" className="bg-navy-900 py-24">
      <Container>
        <SectionHeading
          align="center"
          tone="light"
          kicker="Videos"
          title="Escúchalo de la propia candidata"
        />
        <div className="mx-auto mt-14 grid max-w-3xl gap-8 sm:grid-cols-2">
          {videos.map((video, i) => (
            <Reveal key={video.id} delay={0.1 * i}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
