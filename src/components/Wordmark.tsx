import Image from "next/image";
import Link from "next/link";

interface WordmarkProps {
  variant?: "dark" | "light";
  href?: string;
}

export function Wordmark({ variant = "light", href = "/" }: WordmarkProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-md select-none focus-visible:outline-offset-4"
      aria-label="Disruptive Solutions — Home"
    >
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={32}
        height={32}
        priority
        className="h-8 w-8 shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-semibold tracking-[-0.02em] ${
            isLight ? "text-ink-950" : "text-paper-50"
          }`}
        >
          Disruptive
          <span
            className={
              isLight
                ? "font-medium text-ink-500"
                : "font-medium text-slate-300"
            }
          >
            {" "}
            Solutions
          </span>
        </span>
      </span>
    </Link>
  );
}
