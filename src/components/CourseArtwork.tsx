export function CourseArtwork({ type }: { type: number }) {
  return (
    <div className="course-art" aria-hidden="true">
      <svg viewBox="0 0 320 160" fill="none">
        {type === 0 ? (
          <>
            <path
              d="M105 80H205M105 80C150 80 145 36 184 36H205M105 80C150 80 145 124 184 124H205"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="87" cy="80" r="21" fill="var(--emerald)" />
            <circle cx="220" cy="36" r="16" fill="var(--lime)" />
            <circle
              cx="220"
              cy="80"
              r="14"
              fill="white"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="220" cy="124" r="12" fill="var(--emerald)" />
          </>
        ) : type === 1 ? (
          <>
            <circle cx="134" cy="79" r="41" fill="var(--lime)" />
            <rect
              x="131"
              y="28"
              width="76"
              height="106"
              rx="7"
              fill="var(--white)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M146 52H188M146 71H188M146 90H174"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M192 98L221 115L207 118L202 132L192 98Z"
              fill="var(--forest)"
              stroke="var(--white)"
              strokeWidth="2"
            />
          </>
        ) : (
          <>
            <path
              d="M105 104H164Q183 104 183 84V56Q183 40 204 40H218M142 55H164Q183 55 183 75V105Q183 122 204 122H217"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <rect
              x="65"
              y="85"
              width="40"
              height="40"
              rx="7"
              fill="var(--white)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <rect
              x="104"
              y="34"
              width="43"
              height="43"
              rx="7"
              fill="var(--lime)"
            />
            <rect
              x="218"
              y="20"
              width="41"
              height="41"
              rx="7"
              fill="var(--emerald)"
            />
            <rect
              x="217"
              y="100"
              width="41"
              height="41"
              rx="7"
              fill="var(--white)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </>
        )}
      </svg>
    </div>
  );
}
