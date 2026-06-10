// Pequenos componentes de UI reutilizáveis (server-safe).
import Link from "next/link";
import { initials } from "@/lib/format";
import type { ObraStatus } from "@/lib/types";

/* ----------------------------- Avatar ----------------------------- */

export function Avatar({
  name,
  color,
  size = 48,
}: {
  name: string;
  color?: string;
  size?: number;
}) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-serif text-white shrink-0"
      style={{
        width: size,
        height: size,
        background: color ?? "#002776",
        fontSize: size * 0.4,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/* ----------------------------- Badge ------------------------------ */

const STATUS_STYLES: Record<ObraStatus, string> = {
  Rascunho: "bg-muted text-muted-foreground",
  "Buscando Literata": "bg-brand-yellow-soft text-brand-yellow-dark",
  "Em Revisão": "bg-brand-blue-soft text-brand-blue",
  Publicada: "bg-brand-green-soft text-brand-green-dark",
};

export function StatusBadge({ status }: { status: ObraStatus }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function Badge({
  children,
  tone = "blue",
}: {
  children: React.ReactNode;
  tone?: "blue" | "green" | "yellow" | "neutral";
}) {
  const tones = {
    blue: "bg-brand-blue-soft text-brand-blue",
    green: "bg-brand-green-soft text-brand-green-dark",
    yellow: "bg-brand-yellow-soft text-brand-yellow-dark",
    neutral: "bg-muted text-muted-foreground",
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ----------------------------- Button ----------------------------- */

type ButtonVariant = "primary" | "secondary" | "ghost" | "yellow";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-green text-white hover:bg-brand-green-dark shadow-sm",
  secondary:
    "bg-brand-blue text-white hover:bg-brand-blue-light shadow-sm",
  yellow:
    "bg-brand-yellow text-brand-blue hover:brightness-95 shadow-sm font-semibold",
  ghost:
    "bg-transparent text-brand-blue border border-border hover:bg-surface",
};

const baseButton =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${baseButton} ${BUTTON_STYLES[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: ButtonVariant = "primary") {
  return `${baseButton} ${BUTTON_STYLES[variant]}`;
}

/* ----------------------------- Stars ------------------------------ */

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-brand-yellow-dark">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
      <span className="text-xs font-semibold text-foreground">
        {rating > 0 ? rating.toFixed(1) : "Novo"}
      </span>
    </span>
  );
}
