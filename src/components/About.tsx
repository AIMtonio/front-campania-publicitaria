import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { bio, colorMeaning } from "@/data/content";

export function About() {
  return (
    <section id="historia" className="bg-white py-24">
      <Container className="grid gap-16 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
        <div>
          <SectionHeading kicker="Sobre Andrea" title={bio.heading} />
          <div className="mt-6 flex flex-col gap-5 text-base leading-relaxed text-navy-800/90 sm:text-lg">
            {bio.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 16)} delay={0.08 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="flex flex-col gap-5">
          <div className="rounded-3xl border border-navy-900/10 bg-cream p-7">
            <h3 className="font-display text-xl font-semibold text-navy-900">
              Identidad visual
            </h3>
            <p className="mt-2 text-sm text-navy-700/80">
              Los colores de Acuerdo Local se relacionan con los tres ejes de la campaña:
              escuchar, informar y responder.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {colorMeaning.map((color) => (
                <li key={color.hex} className="flex items-start gap-3">
                  <span
                    className="mt-1 h-6 w-6 shrink-0 rounded-full border border-navy-900/10 shadow-sm"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{color.name}</p>
                    <p className="text-sm text-navy-700/75">{color.meaning}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
