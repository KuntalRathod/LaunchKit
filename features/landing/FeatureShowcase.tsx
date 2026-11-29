import { landingConfig } from "@/config";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { FaDiscord, FaGithub, FaGoogle } from "react-icons/fa";

const { features, techStack } = landingConfig;

// Bento: the three configured features get large cards with a small visual each.
// Polar and Arcjet come from the tech stack config and fill the second row.
const extras = techStack.filter((t) => ["Polar", "Arcjet"].includes(t.title));

function AuthVisual() {
  const rows = [
    { icon: FaGithub, label: "Continue with GitHub" },
    { icon: FaGoogle, label: "Continue with Google" },
    { icon: FaDiscord, label: "Continue with Discord" },
  ];
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex items-center gap-3 rounded-xl border bg-background px-4 py-2.5 text-sm"
        >
          <r.icon className="size-4 text-muted-foreground" />
          {r.label}
        </div>
      ))}
    </div>
  );
}

function AiVisual() {
  return (
    <div className="space-y-2">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
        Summarize my signups this week
      </div>
      <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border bg-background px-3.5 py-2 text-sm">
        <span className="mb-1 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          tool: getSignupStats
        </span>
        48 new signups, up 12% on last week.
      </div>
    </div>
  );
}

function ThemeVisual() {
  const swatches = [
    "#f97316",
    "#3b82f6",
    "#8b5cf6",
    "#f43f5e",
    "#10b981",
    "#f59e0b",
  ];
  return (
    <div className="flex flex-wrap gap-2.5">
      {swatches.map((c) => (
        <span
          key={c}
          className="size-9 rounded-full ring-2 ring-background"
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  );
}

const visuals = [AuthVisual, AiVisual, ThemeVisual];
const spans = ["md:col-span-3", "md:col-span-3", "md:col-span-2"];

export const FeatureShowcase = () => {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="lk-reveal mx-auto mb-14 max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">Everything wired</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          The boring parts are already done.
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          Auth, payments, AI, security and theming, connected and ready, so you
          start on the part that makes your product different.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-6">
        {features.map((feature, i) => {
          const Visual = visuals[i];
          return (
            <article
              key={feature.title}
              className={cn(
                "lk-reveal group flex flex-col rounded-3xl border bg-card p-7 transition-colors duration-200 hover:border-primary/40",
                spans[i],
              )}
            >
              <div className="mb-6 rounded-2xl bg-muted/50 p-5">
                {Visual && <Visual />}
              </div>
              <div className="flex items-center gap-2 text-primary">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
              <ul className="mt-5 space-y-2">
                {feature.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <Check className="size-4 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}

        {extras.map((item) => (
          <article
            key={item.title}
            className="lk-reveal rounded-3xl border bg-card p-7 transition-colors duration-200 hover:border-primary/40 md:col-span-2"
          >
            <item.icon size="30" className="text-primary" />
            <h3 className="mt-5 text-lg font-semibold tracking-tight">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
