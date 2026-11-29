import { ModeToggle } from "@/components/mode-toggle";
import { appConfig } from "@/config";
import Link from "next/link";
import { LaunchKitLockup } from "@/components/launchkit-logo";
import { ArrowUpRight } from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// A solid plate on top of the hero image, so links stay readable on the busy
// artwork. Colours come from the --hero-* variables (see .lk-hero in globals.css)
// and switch with the theme.
const links = [
  { label: "Features", href: "#features" },
  { label: "Process", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const Header = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <header className="absolute inset-x-6 top-6 z-30 text-(--hero-ink) sm:inset-x-8 sm:top-8">
      <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto] items-center gap-6 border border-(--hero-ink)/15 bg-(--hero-paper) pl-4 pr-2 shadow-[0_10px_30px_-12px_rgba(26,9,5,0.45)] sm:pl-5 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" prefetch className="group flex w-fit items-center gap-2.5">
          <LaunchKitLockup
            size={34}
            accent="var(--hero-accent)"
            className="transition-transform duration-300 ease-(--ease-out) group-hover:-translate-y-0.5"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 font-mono text-[12px] font-medium uppercase tracking-[0.12em] md:flex"
        >
          {links.map((link, i) => (
            <a key={link.href} href={link.href} className="lk-link py-1">
              <span className="mr-1.5 text-(--hero-accent)">0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <Link
            href={appConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="lk-link mr-3 hidden items-center gap-1 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.12em] lg:inline-flex"
          >
            Source
            <ArrowUpRight className="size-3.5" />
          </Link>
          <ModeToggle className="text-(--hero-ink) hover:bg-(--hero-ink)/10 hover:text-(--hero-ink) dark:hover:bg-(--hero-ink)/10 dark:hover:text-(--hero-ink)" />
          <Link
            href={session?.user ? "/dashboard" : "/sign-in"}
            prefetch
            className="group ml-1 inline-flex h-10 items-center gap-2 bg-(--hero-ink) px-4 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-(--hero-paper) transition-[transform,background-color] duration-150 ease-(--ease-out) hover:bg-(--hero-ink)/85 active:scale-[0.97]"
          >
            {session?.user ? "Dashboard" : "Get started"}
            <ArrowUpRight className="size-3.5 transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
};
