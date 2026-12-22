import { Carousel } from "./Carousel";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { gallery } from "@/data/content";

export function Gallery() {
  return (
    <section id="galeria" className="bg-white py-24">
      <Container>
        <SectionHeading
          align="center"
          kicker="Galería"
          title="La campaña, en imágenes"
          description="Recorridos, encuentros y momentos del cierre de campaña en Santa Aurora."
        />
        <Reveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <Carousel images={gallery} />
        </Reveal>
      </Container>
    </section>
  );
}
