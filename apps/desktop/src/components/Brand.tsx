export function EyeMark({
  className = "",
  sleepy = false,
}: {
  className?: string;
  sleepy?: boolean;
}) {
  return (
    <svg
      className={className}
      width="40"
      height="26"
      viewBox="0 0 72 40"
      fill="none"
      aria-hidden="true"
    >
      {sleepy ? (
        <path
          d="M4 12S16 31 36 31s32-19 32-19"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d="M3 20S16 3 36 3s33 17 33 17-13 17-33 17S3 20 3 20Z"
            stroke="currentColor"
            strokeWidth="4"
          />
          <circle cx="36" cy="20" r="10" fill="currentColor" />
          <circle cx="39" cy="17" r="2" fill="var(--app-paper,#f1f2ed)" />
        </>
      )}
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
export function EyeFriend({
  className = "",
  sleepy = false,
}: {
  className?: string;
  sleepy?: boolean;
}) {
  return (
    <svg className={className} viewBox="0 0 310 180" fill="none" aria-hidden="true">
      {sleepy ? (
        <g stroke="#20221f" strokeWidth="6" strokeLinecap="round">
          <path d="M12 80q65 60 130 0M168 80q65 60 130 0" />
        </g>
      ) : (
        <>
          <ellipse cx="78" cy="90" rx="72" ry="49" fill="#c5c8bb" />
          <ellipse cx="232" cy="90" rx="72" ry="49" fill="#c5c8bb" />
          <ellipse cx="78" cy="85" rx="72" ry="49" fill="#f7f8f2" />
          <ellipse cx="232" cy="85" rx="72" ry="49" fill="#f7f8f2" />
          {[78, 232].map((x) => (
            <g key={x}>
              <circle cx={x} cy="84" r="39" fill="#3c4727" />
              <circle cx={x} cy="84" r="33" fill="#a6ae5b" />
              <circle
                cx={x}
                cy="84"
                r="26"
                stroke="#77813f"
                strokeWidth="7"
                strokeDasharray="1 3"
              />
              <circle cx={x} cy="84" r="18" fill="#20221f" />
              <ellipse
                cx={x + 8}
                cy="74"
                rx="8"
                ry="5"
                fill="white"
                transform={`rotate(-25 ${x + 8} 74)`}
              />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
