import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";
import { academicDisclaimer, site } from "@/data/content";

export function Footer() {
  return (
    <footer id="contacto" className="bg-navy-950 pb-10 pt-20 text-cream">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <p className="font-display text-2xl italic text-white sm:text-3xl">
            «{site.slogan}»
          </p>
          <div>
            <p className="font-display text-lg font-semibold text-white">{site.candidate}</p>
            <p className="text-sm text-white/60">{site.party} · {site.office}</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Síguenos
            </p>
            <SocialLinks className="text-white" />
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-center">
          <p className="max-w-2xl text-xs leading-relaxed text-white/50">
            {academicDisclaimer}
          </p>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {site.candidate} · {site.party}. Proyecto de simulación académica.
          </p>
        </div>
      </Container>
    </footer>
  );
}
