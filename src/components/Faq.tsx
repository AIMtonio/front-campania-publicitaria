import Image from "next/image";
import { Container } from "./Container";
import { FaqAccordion } from "./FaqAccordion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { faqCover, faqs } from "@/data/content";

export function Faq() {
  return (
    <section id="preguntas-frecuentes" className="bg-white py-24">
      <Container>
        <SectionHeading align="center" kicker="Dudas comunes" title="Preguntas frecuentes" />
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-10">
          <Reveal className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-3xl shadow-sm ring-1 ring-navy-900/5">
              <Image
                src={faqCover}
                alt="Infografía de preguntas frecuentes: alcance de la candidatura, folios, costos y confirmación"
                width={864}
                height={1152}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion faqs={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
