import { landingConfig } from "@/config";

const { steps } = landingConfig;

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-y bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="lk-reveal mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            From clone to live in an afternoon.
          </h2>
        </div>

        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="lk-reveal rounded-3xl border bg-background p-7"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-semibold text-primary">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
