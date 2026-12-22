import { Reveal } from "./Reveal";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  tone = "dark",
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const titleColor = tone === "light" ? "text-white" : "text-navy-900";
  const descriptionColor = tone === "light" ? "text-white/70" : "text-navy-700/80";

  return (
    <Reveal className={`flex flex-col gap-3 ${alignment}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
        {kicker}
      </span>
      <h2 className={`font-display text-3xl font-semibold sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`max-w-2xl text-balance text-base sm:text-lg ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
