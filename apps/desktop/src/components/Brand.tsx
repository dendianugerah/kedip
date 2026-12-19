export function EyeMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="26"
      viewBox="0 0 72 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 20S16 3 36 3s33 17 33 17-13 17-33 17S3 20 3 20Z"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <circle cx="36" cy="20" r="9" fill="currentColor" />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="app-brand">
      <EyeMark />
      kedip
    </span>
  );
}
