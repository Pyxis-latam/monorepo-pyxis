import { buttonClasses, type ButtonSize, type ButtonVariant } from "./buttonStyles";

export type ExternalButtonProps = {
  href: string;
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/** A call to action that leaves the landing: opens in a new tab. */
export function ExternalButton({
  href,
  label,
  variant = "solid",
  size = "md",
  className = "",
}: ExternalButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-variant={variant}
      className={buttonClasses(variant, size, className)}
    >
      {label}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <path
          d="M5 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
