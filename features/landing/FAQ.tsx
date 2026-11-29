import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { landingConfig } from "@/config";

const { faq } = landingConfig;

export const FAQ = () => {
  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="lk-reveal md:sticky md:top-28 md:self-start">
          <p className="text-sm font-medium text-primary">FAQ</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Questions, answered.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Everything you need to know before you clone it.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="lk-reveal w-full rounded-3xl border bg-card"
        >
          {faq.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`item-${i}`}
              className="px-2"
            >
              <AccordionTrigger className="py-5 text-left text-base font-medium hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
