import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  /** "dark" = dark-green wordmark for white surfaces, "light" = white wordmark for deep-green surfaces */
  tone?: "dark" | "light";
  className?: string;
  textClassName?: string;
}

export const Logo = ({ size = 36, tone = "dark", className, textClassName }: LogoProps) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <Image
      src="/logo.svg"
      alt="Minvara logo"
      width={size}
      height={size}
      className="shrink-0 drop-shadow-sm"
      priority
    />
    <span
      className={cn(
        "text-xl font-bold tracking-tight",
        tone === "light" ? "text-white" : "text-green-950",
        textClassName
      )}
    >
      Min<span className={tone === "light" ? "text-green-300" : "text-green-600"}>vara</span>
    </span>
  </span>
);
