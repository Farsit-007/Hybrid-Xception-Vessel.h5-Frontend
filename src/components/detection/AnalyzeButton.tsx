interface AnalyzeButtonProps {
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
}

export default function AnalyzeButton({
  loading,
  disabled,
  onClick,
}: AnalyzeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={`group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all sm:w-auto ${
        loading
          ? "cursor-progress bg-gradient-to-r from-cyan-400/80 to-blue-500/80 text-navy-950"
          : "bg-gradient-to-r from-cyan-400 to-blue-500 text-navy-950 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 hover:shadow-cyan-400/30"
      } disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0`}
    >
      {loading && (
        <span
          aria-hidden
          className="absolute inset-0 -z-0 animate-pulse bg-white/10"
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {loading ? (
          <>
            <span
              className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-navy-950/40 border-t-navy-950"
              aria-hidden
            />
            Analyzing Retina…
          </>
        ) : (
          <>
            Analyze Image
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </>
        )}
      </span>
    </button>
  );
}
