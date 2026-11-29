import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { appConfig, landingConfig } from "@/config";
import type { CSSProperties } from "react";

const { hero } = landingConfig;

// Colours come from the --hero-* variables (see .lk-hero in globals.css), so the
// hero has its own light and dark treatment on top of the artwork.
const INK = "text-(--hero-ink)";

const specs = [
  { n: "01", label: "Auth", value: "Better Auth" },
  { n: "02", label: "Billing", value: "Polar" },
  { n: "03", label: "Intelligence", value: "Vercel AI SDK" },
  { n: "04", label: "Security", value: "Arcjet" },
];

const delay = (ms: number): CSSProperties =>
  ({ "--delay": `${ms}ms` }) as CSSProperties;

/** One headline line inside a mask, so the text rises into place. */
function Line({
  children,
  at,
  className = "",
}: {
  children: React.ReactNode;
  at: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className={`lk-line ${className}`} style={delay(at)}>
        {children}
      </span>
    </span>
  );
}

export const Hero = () => {

  return (
    <section
      className={`relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-(--hero-base) ${INK}`}
    >
      <Image
        src="/background-img.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="lk-image -z-10 object-cover object-[68%_center]"
      />

      {/* Readability scrims. In light mode they fade the image into flat coral behind
          the text (left) and the spec strip (bottom). In dark mode the same layers
          fade to near-black, and a dim layer pulls the artwork down. The statue
          stays visible in both. */}
      <div aria-hidden className="lk-hero-dim pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="lk-hero-scrim-left pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="lk-hero-scrim-bottom pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48" />

      {/* Editorial frame: hairline inset border with corner marks. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-3 border border-(--hero-ink)/25 sm:inset-5"
      >
        {[
          "-left-[5px] -top-[5px]",
          "-right-[5px] -top-[5px]",
          "-bottom-[5px] -left-[5px]",
          "-bottom-[5px] -right-[5px]",
        ].map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} size-2.5 bg-(--hero-ink) [clip-path:polygon(40%_0,60%_0,60%_40%,100%_40%,100%_60%,60%_60%,60%_100%,40%_100%,40%_60%,0_60%,0_40%,40%_40%)]`}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-28 sm:px-10 sm:pt-32">
        <div className="flex flex-1 flex-col justify-center pb-10">
          <p
            className="lk-enter mb-6 flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.16em]"
            style={{ ...delay(0), "--lk-rise": "0px" } as CSSProperties}
          >
            <span className="h-px w-8 bg-(--hero-ink)" />
            Open-source SaaS starter · MIT
          </p>

          <h1 className="font-display text-[clamp(3rem,min(9.2vw,15.5vh),8.75rem)] leading-[0.92] tracking-[-0.02em] text-balance md:max-w-[62%]">
            <Line at={80}>{hero.titleAccent}</Line>
            <Line at={190} className="italic">
              {hero.title}
            </Line>
          </h1>

          <div
            className="lk-enter mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-12 md:max-w-[62%]"
            style={{ ...delay(380), "--lk-rise": "12px" } as CSSProperties}
          >
            <p className="max-w-sm text-base font-medium leading-relaxed text-(--hero-ink)">
              {hero.subtitle}
            </p>

            <div className="flex shrink-0 flex-col items-start gap-4">
              <Link
                href={appConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-3 bg-(--hero-ink) px-6 font-mono text-[12px] uppercase tracking-[0.14em] text-(--hero-paper) transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-(--hero-ink)/85 active:scale-[0.97]"
              >
                {hero.cta}
                <ArrowUpRight className="size-4 transition-transform duration-200 ease-(--ease-out) group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#features"
                className="lk-link group inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em]"
              >
                {hero.secondaryCta}
                <ArrowDown className="size-3.5 transition-transform duration-200 ease-(--ease-out) group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Spec strip */}
        <dl
          className="lk-enter grid grid-cols-2 border-t border-(--hero-ink)/40 md:grid-cols-4"
          style={{ ...delay(520), "--lk-rise": "8px" } as CSSProperties}
        >
          {specs.map((s, i) => (
            <div
              key={s.n}
              className={`px-0 py-5 md:px-5 ${i === 0 ? "md:pl-0" : ""} ${
                i > 0 ? "md:border-l md:border-(--hero-ink)/30" : ""
              } ${i % 2 === 1 ? "border-l border-(--hero-ink)/30 pl-5 md:pl-5" : ""}`}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-(--hero-ink)">
                {s.n} — {s.label}
              </dt>
              <dd className="mt-1.5 font-display text-2xl leading-none">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
