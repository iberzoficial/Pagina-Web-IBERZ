type DoveMarkProps = {
  className?: string;
};

/** Paloma + cruz de línea, derivada del isotipo IBERZ. */
export default function DoveMark({ className }: DoveMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M24 6v36" />
      <path d="M12 16h24" />
      <path d="M24 16c-3-4-8-5-12-3 2 4 6 6 10 5.5" />
    </svg>
  );
}
