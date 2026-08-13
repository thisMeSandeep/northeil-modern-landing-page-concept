// Decorative by default — pair with visible text, or pass a label when standalone
export function LogoIcon({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <circle cx="16" cy="16" r="15" fill="currentColor" />
      {/* Override --logo-negative to sit the mark on anything other than the page ground */}
      <circle
        cx="13.2"
        cy="13.2"
        r="8.9"
        fill="var(--logo-negative, var(--color-ground))"
      />
      <path
        d="M2.6 22.8Q8.5 26.5 13.2 21.2Q16.8 16.6 20.4 19.6Q25 23.4 30.4 20.6A15 15 0 0 1 2.6 22.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
