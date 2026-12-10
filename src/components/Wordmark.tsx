import Link from "next/link";

interface WordmarkProps {
  variant?: "dark" | "light";
  href?: string;
}

export function Wordmark({ variant = "light", href = "/" }: WordmarkProps) {
  const isLight = variant === "light";

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="24"
          height="24"
          rx="5"
          className={isLight ? "fill-navy-950" : "fill-white/10"}
          stroke={isLight ? "#091120" : "rgba(255,255,255,0.16)"}
          strokeWidth="1.2"
        />
        <path
          d="M7.5 8H13C16.0376 8 18.5 10.2386 18.5 13C18.5 15.7614 16.0376 18 13 18H7.5V8Z"
          stroke={isLight ? "#FAF9F6" : "#FAF9F6"}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <rect
          x="11"
          y="11.5"
          width="3.2"
          height="3"
          rx="0.75"
          fill="#38BDF8"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-semibold tracking-[-0.02em] ${
            isLight ? "text-ink-950" : "text-paper-50"
          }`}
        >
          Disruptive
          <span className={isLight ? "text-ink-500 font-medium" : "text-slate-400 font-medium"}>
            {" "}
            Solutions
          </span>
        </span>
      </span>
    </span>
  );

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus-visible:outline-offset-4"
      aria-label="Disruptive Solutions — Home"
    >
      {content}
    </Link>
  );
}
