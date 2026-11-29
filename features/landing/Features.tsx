import { landingConfig } from "@/config";

const { techStack } = landingConfig;

/** Logo strip: constant motion, so linear easing; pauses on hover. */
export const Features = () => {
  const items = [...techStack, ...techStack];

  return (
    <section className="border-y py-8">
      <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Built on the stack you already know
      </p>
      <div className="lk-marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="lk-marquee flex w-max gap-12 pr-12">
          {items.map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= techStack.length}
              className="flex items-center gap-2.5 text-muted-foreground"
            >
              <item.icon size="26" />
              <span className="text-sm font-medium">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
