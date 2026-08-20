interface ArrowRightIconProps {
  className?: string;
}

export default function ArrowRightIcon({ className = "h-4 w-4" }: ArrowRightIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}