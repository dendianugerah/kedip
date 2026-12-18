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
      width="32"
      height="28"
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden="true"
    >
      {sleepy ? (
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M5 16q7 14 14 0M29 16q7 14 14 0" />
        </g>
      ) : (
        <>
          <ellipse cx="12" cy="20" rx="11" ry="18" fill="currentColor" />
          <ellipse cx="36" cy="20" rx="11" ry="18" fill="currentColor" />
          <ellipse cx="14" cy="19" rx="3.5" ry="7" fill="var(--app-paper, #faf9f5)" />
          <ellipse cx="38" cy="19" rx="3.5" ry="7" fill="var(--app-paper, #faf9f5)" />
        </>
      )}
    </svg>
  );
}

export function Brand() {
  return (
    <span className="app-brand">
      <EyeMark />
      kedip<span>.</span>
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
    <svg className={className} viewBox="0 0 200 215" fill="none" aria-hidden="true">
      <path
        d="M17 108C13 43 44 10 99 10s88 34 84 98l-3 38c-2 40-24 56-80 56s-79-16-81-56l-2-38Z"
        fill="#ADBF90"
      />
      <path
        d="M156 37c15 18 18 42 16 74l-3 34c-2 33-21 48-64 51 53 2 73-15 75-50l3-38c2-32-6-56-27-71Z"
        fill="#9BAF7C"
      />
      {sleepy ? (
        <g stroke="#30432D" strokeWidth="5" strokeLinecap="round">
          <path d="M44 84q16 24 32 0M124 84q16 24 32 0" />
        </g>
      ) : (
        <>
          <ellipse cx="65" cy="91" rx="29" ry="43" fill="#FFFEF6" />
          <ellipse cx="135" cy="91" rx="29" ry="43" fill="#FFFEF6" />
          <ellipse cx="70" cy="94" rx="12" ry="21" fill="#28352C" />
          <ellipse cx="140" cy="94" rx="12" ry="21" fill="#28352C" />
        </>
      )}
      <ellipse cx="39" cy="135" rx="11" ry="6" fill="#D9AB8D" />
      <ellipse cx="161" cy="135" rx="11" ry="6" fill="#D9AB8D" />
      <path d="M86 145q14 16 28 0" stroke="#30432D" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
