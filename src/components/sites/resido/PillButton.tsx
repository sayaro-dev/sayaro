import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "tertiary";

export function PillButton({
  children,
  href,
  variant = "primary",
  className,
  type,
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-[15px] font-medium tracking-tight transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]";

  const variants: Record<Variant, string> = {
    primary: "bg-primary text-white",
    secondary: "bg-white text-foreground",
    tertiary: "bg-white/20 text-white",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
