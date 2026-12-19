import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "light" | "outlineLight" | "ghost" | "accent";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-accent-deep shadow-sm",
  accent: "bg-accent text-white hover:bg-accent-deep shadow-sm",
  secondary: "bg-surface text-ink border border-line-strong hover:border-ink",
  light: "bg-white text-ink hover:bg-white/90",
  outlineLight: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  ghost: "text-ink hover:bg-ink/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href) || href.startsWith("#");
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow = false,
    className,
    children,
  } = props;

  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-smooth",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="h-3.5 w-3.5 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5"
        >
          <path
            d="M2.5 8h10.5M9 3.5 13.5 8 9 12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    if (isExternal(href) && !href.startsWith("#")) {
      return (
        <a
          href={href}
          className={classes}
          target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
          rel={rel ?? (href.startsWith("http") ? "noopener noreferrer" : undefined)}
          onClick={onClick}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick} target={target} rel={rel}>
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    disabled,
    onClick,
    name,
    value,
    form,
    "aria-label": ariaLabel,
    "aria-busy": ariaBusy,
  } = props as ButtonAsButton;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      name={name}
      value={value}
      form={form}
      aria-label={ariaLabel}
      aria-busy={ariaBusy}
      className={cn(classes, disabled && "pointer-events-none opacity-60")}
    >
      {content}
    </button>
  );
}
