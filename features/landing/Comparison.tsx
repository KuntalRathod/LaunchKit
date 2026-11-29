import { Check, Minus } from "lucide-react";
import { appConfig, landingConfig } from "@/config";

const { comparison } = landingConfig;

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm font-medium">{value}</span>;
  }
  return value ? (
    <Check className="mx-auto size-4 text-primary" aria-label="Yes" />
  ) : (
    <Minus
      className="mx-auto size-4 text-muted-foreground/40"
      aria-label="No"
    />
  );
}

export const Comparison = () => {
  return (
    <section className="border-y bg-muted/30">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="lk-reveal mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Compare</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Why {appConfig.name}?
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Most starters give you auth and payments. This one adds an AI-native
            foundation, for a fraction of the price.
          </p>
        </div>

        <div className="lk-reveal overflow-x-auto rounded-3xl border bg-background">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-b">
                <th className="w-[38%] px-6 py-4 text-left font-medium text-muted-foreground">
                  Feature
                </th>
                <th className="bg-primary/5 px-4 py-4 text-center font-semibold text-primary">
                  {appConfig.name}
                </th>
                {comparison.competitors.map((name) => (
                  <th
                    key={name}
                    className="px-4 py-4 text-center font-medium text-muted-foreground"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr
                  key={row.feature}
                  className="border-b transition-colors duration-150 last:border-0 hover:bg-muted/40"
                >
                  <td className="px-6 py-3.5 text-muted-foreground">
                    {row.feature}
                  </td>
                  {row.values.map((val, j) => (
                    <td
                      key={j}
                      className={`px-4 py-3.5 text-center ${j === 0 ? "bg-primary/5" : ""}`}
                    >
                      <CellValue value={val} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
