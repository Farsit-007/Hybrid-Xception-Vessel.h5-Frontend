interface BrandMarkProps {
  size?: "sm" | "md";
  href?: string;
}

export default function BrandMark({ size = "sm", href }: BrandMarkProps) {
  const dim = size === "md" ? "h-9 w-9" : "h-8 w-8";
  const icon = size === "md" ? "h-5 w-5" : "h-4 w-4";
  const wordSize = size === "md" ? "text-xl" : "text-lg";

  const content = (
    <>
      <span className={`relative inline-flex ${dim} items-center justify-center`}>
        <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/40 to-blue-600/40 blur-md" />
        <span className="absolute inset-[2px] rounded-full bg-navy-950" />
        <svg
          viewBox="0 0 24 24"
          className={`relative ${icon} text-cyan-300`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M2 12c2.5-4.5 6-7 10-7s7.5 2.5 10 7c-2.5 4.5-6 7-10 7s-7.5-2.5-10-7Z" />
        </svg>
      </span>
      <span className={`font-display ${wordSize} font-semibold tracking-tight text-white`}>
        Retina<span className="text-cyan-300">AI</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="group flex items-center gap-2">
        {content}
      </a>
    );
  }
  return <span className="flex items-center gap-2">{content}</span>;
}