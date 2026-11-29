import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import LaunchKitLogo from "@/components/launchkit-logo";
import { appConfig, landingConfig } from "@/config";

const { footer } = landingConfig;

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Process", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: appConfig.github, external: true },
      {
        label: "Changelog",
        href: `${appConfig.github}/blob/main/CHANGELOG.md`,
        external: true,
      },
      {
        label: "License",
        href: `${appConfig.github}/blob/main/LICENSE`,
        external: true,
      },
    ],
  },
  {
    title: "Legal",
    links: footer.links.map((l) => ({ label: l.label, href: l.href })),
  },
] as { title: string; links: { label: string; href: string; external?: boolean }[] }[];

const mono = "font-mono text-[12px] uppercase tracking-[0.12em]";

export const Footer = () => {
  return (
    <footer id="footer" className="relative overflow-hidden border-t">
      <div className="mx-auto max-w-6xl px-6 pt-16">
        {/* Top: statement and link columns */}
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <LaunchKitLogo size={34} />
            <p className="mt-6 font-display text-3xl leading-[1.05] tracking-tight text-balance md:text-4xl">
              Ship the product,
              <br />
              <span className="italic text-primary">not the boilerplate.</span>
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              {appConfig.description}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3"
          >
            {columns.map((col) => (
              <div key={col.title}>
                <p className={`${mono} text-muted-foreground`}>{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="lk-link group inline-flex items-center gap-1 text-[15px]"
                      >
                        {link.label}
                        {link.external && (
                          <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 ease-(--ease-out) group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Wordmark: the i's dot is the same coral comet head as the logo. */}
        <div
          aria-hidden
          className="mt-16 select-none text-center font-display leading-[0.8] tracking-[-0.03em] text-[clamp(4rem,17.5vw,16.5rem)]"
        >
          <span className="text-foreground/90">LaunchK</span>
          <span className="relative inline-block text-foreground/90">
            ı
            <span className="absolute left-1/2 top-[0.2em] size-[0.105em] -translate-x-1/2 rounded-full bg-primary" />
          </span>
          <span className="text-foreground/90">t</span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t">
        <div
          className={`mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-5 text-muted-foreground sm:flex-row sm:items-center ${mono} !text-[11px]`}
        >
          <p>
            © {new Date().getFullYear()} {appConfig.name} · MIT
          </p>
          <p>
            Built by{" "}
            <Link
              href={appConfig.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lk-link text-foreground"
            >
              {appConfig.creator.name}
            </Link>
          </p>
          <a href="#" className="lk-link group inline-flex items-center gap-1.5 text-foreground">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-200 ease-(--ease-out) group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
