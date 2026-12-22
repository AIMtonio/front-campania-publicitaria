import Image from "next/image";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { electionDay, site } from "@/data/content";

export function ElectionDay() {
  return (
    <section id="jornada-electoral" className="bg-cream py-24">
      <Container>
        <SectionHeading
          align="center"
          kicker={site.election}
          title="Todo lo que debes saber antes de votar"
          description="Información práctica sobre la jornada electoral en Santa Aurora."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {electionDay.map((block, i) => (
            <Reveal key={block.heading} delay={0.1 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-navy-950 text-white shadow-sm">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={block.image}
                    alt={block.heading}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-display text-lg font-semibold text-gold-300">
                    {block.heading}
                  </h3>
                  <ul className="flex flex-col gap-1.5 text-sm text-white/80">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
