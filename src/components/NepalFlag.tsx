interface NepalFlagProps {
  className?: string;
}

export function NepalFlag({ className = 'w-5 h-6' }: NepalFlagProps) {
  return (
    <svg
      viewBox="0 0 24 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Flag of Nepal"
      role="img"
    >
      {/* Blue outer border */}
      <path d="M1.5 1.5L22 13.5H11L22.5 28.5H1.5V1.5Z" fill="#003893" />
      {/* Crimson inner triangles */}
      <path d="M3 4.1L16.7 12H7.2L19.1 27H3V4.1Z" fill="#DC143C" />
      {/* Stylized white crescent moon (top pennant) */}
      <path
        d="M5.7 9.8C6.3 10.6 7.3 11 8.4 10.8C9.2 10.7 9.9 10.2 10.3 9.5C9.6 9.9 8.7 10 7.9 9.7C7 9.4 6.2 8.8 5.7 8C5.4 8.6 5.4 9.2 5.7 9.8Z"
        fill="#FFFFFF"
      />
      <circle cx="8" cy="8.7" r="1" fill="#FFFFFF" />
      {/* Stylized white sun (bottom pennant) */}
      <circle cx="8" cy="21" r="2.6" fill="#FFFFFF" />
      <path
        d="M8 16.8L8.6 18.2L10.1 17.4L9.9 19L11.6 19.1L10.5 20.3L11.9 21.3L10.3 21.7L10.9 23.3L9.3 22.8L8.8 24.4L7.7 23.2L6.6 24.3L6.3 22.7L4.7 23.1L5.4 21.5L3.9 20.9L5.3 19.9L4.3 18.6L6 18.7L5.9 17.1L7.3 18.1L8 16.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
