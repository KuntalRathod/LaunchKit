"use client";

import { Button } from "@/components/ui/button";
import { plansConfig } from "@/config";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { toast } from "sonner";

const Pricing = () => {
  const handleCheckout = async (productId: string) => {
    try {
      await authClient.checkout({
        products: [productId],
      });
    } catch (error) {
      console.error("Checkout failed:", error);
      toast.error("Checkout failed. Please try again.");
    }
  };

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="lk-reveal mx-auto mb-14 max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">Pricing</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          Paid starters cost $200. This one doesn&apos;t.
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          Open source and free forever. Clone it, build your SaaS, and keep your
          money.
        </p>
      </div>

      <div
        className={cn(
          "mx-auto grid gap-5",
          plansConfig.length === 1
            ? "max-w-md grid-cols-1"
            : plansConfig.length === 2
              ? "max-w-3xl md:grid-cols-2"
              : "md:grid-cols-3",
        )}
      >
        {plansConfig.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "lk-reveal relative flex flex-col rounded-3xl border bg-card p-8",
              plan.highlighted &&
                "border-primary/50 shadow-xl shadow-primary/10 ring-1 ring-primary/20",
            )}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                Most popular
              </span>
            )}
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
              {plan.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {plan.description}
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-5xl font-semibold tracking-tight tabular-nums">
                {plan.price === 0 ? "$0" : `$${plan.price}`}
              </span>
              <span className="text-sm text-muted-foreground">
                {plan.price === 0
                  ? "forever"
                  : plan.billingPeriod === "month"
                    ? "/month"
                    : "one-time"}
              </span>
            </div>

            <ul className="mt-7 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="size-3 text-primary" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              className="mt-8 h-11 w-full rounded-full font-medium"
              size="lg"
              variant={plan.highlighted ? "default" : "outline"}
              onClick={() => {
                if (plan.href) {
                  window.open(plan.href, "_blank", "noopener,noreferrer");
                } else if (plan.productId) {
                  handleCheckout(plan.productId);
                }
              }}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
