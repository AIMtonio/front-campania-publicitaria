import Image from "next/image";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { proposals } from "@/data/content";

export function Proposals() {
  return (
    <section id="propuestas" className="bg-cream py-24">
      <Container>
        <SectionHeading
          align="center"
          kicker="Tres compromisos"
          title="Propuestas pensadas para la vida diaria"
          description="Más que grandes obras, información clara y seguimiento verificable de lo que ya existe."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {proposals.map((proposal, i) => (
            <Reveal key={proposal.id} delay={0.1 * i}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-900/5 transition-shadow hover:shadow-xl hover:shadow-navy-900/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={proposal.image}
                    alt={proposal.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <span className="text-2xl">{proposal.emoji}</span>
                  <h3 className="font-display text-xl font-semibold text-navy-900">
                    {proposal.title}
                  </h3>
                  <p className="text-sm font-semibold text-navy-600">{proposal.summary}</p>
                  <p className="text-sm leading-relaxed text-navy-700/85">
                    {proposal.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
