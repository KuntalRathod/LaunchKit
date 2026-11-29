import { cn } from "@/lib/utils";

type LaunchKitLogoProps = {
  size?: number | string;
  className?: string;
  /** Colour of the comet head. Defaults to the theme's primary colour. */
  accent?: string;
};

/**
 * LaunchKit mark: an L and a K sharing one stem.
 * The K's upper arm is a comet tail, slim where it leaves the stem and widening
 * toward a round head, so the letter itself is the launch. The L's foot is the
 * pad it leaves from. The letterform follows `currentColor`; only the head
 * takes the accent.
 */
const LaunchKitLogo = ({
  size = 24,
  className,
  accent = "var(--primary)",
}: LaunchKitLogoProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="4 0 44 48"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="LaunchKit logo"
    >
      <g fill="currentColor">
        {/* comet tail (the K's upper arm) */}
        <polygon points="12.60,34.24 38.23,11.86 33.97,7.34 10.13,31.62" />
        {/* the K's lower leg */}
        <polygon points="18.94,24.75 32.65,38.57 35.77,35.47 22.06,21.65" />
        {/* shared stem and the L's foot */}
        <path d="M8 6H15V37H40V42H8Z" />
      </g>
      <circle cx="37.6" cy="8.2" r="5" fill={accent} />
    </svg>
  );
};

export default LaunchKitLogo;

/**
 * Mark plus wordmark. The wordmark is set in the display serif with a dotless i
 * whose dot is the same comet head as the mark, lifted a little higher, so the
 * two parts read as one drawing.
 */
export function LaunchKitLockup({
  size = 28,
  className,
  accent = "var(--primary)",
}: LaunchKitLogoProps) {
  const px = typeof size === "number" ? size : 28;
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="LaunchKit"
    >
      <LaunchKitLogo size={px} accent={accent} />
      <span
        aria-hidden
        className="font-display leading-none tracking-[-0.015em]"
        style={{ fontSize: px * 1.08 }}
      >
        LaunchK
        <span className="relative inline-block">
          ı
          <span
            className="absolute left-1/2 rounded-full"
            style={{
              width: "0.2em",
              height: "0.2em",
              top: "0.0em",
              transform: "translateX(-50%)",
              backgroundColor: accent,
            }}
          />
        </span>
        t
      </span>
    </span>
  );
}
