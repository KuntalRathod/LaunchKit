import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { landingConfig } from "@/config";
import Link from "next/link";

const { finalCta } = landingConfig;

export const FinalCta = () => {
  return (
    <section className="px-6 pb-24">
      <div className="lk-reveal relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-primary px-8 py-16 text-center text-primary-foreground md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:24px_24px]"
        />
        <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          {finalCta.title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-pretty opacity-90">
          {finalCta.subtitle}
        </p>
        <Link href="/sign-in" prefetch className="relative mt-8 inline-block">
          <Button
            size="lg"
            variant="secondary"
            className="group h-12 rounded-full px-7 text-base"
          >
            {finalCta.button}
            <ArrowRight className="ml-1 size-4 transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5" />
          </Button>
        </Link>
      </div>
    </section>
  );
};
