import React from "react";

interface AswanMarkProps {
  className?: string;
}

/**
 * Monoline geometric "aS" monogram traced from the aswanstudio brand mark.
 */
export function AswanMark({ className = "w-7 h-5" }: AswanMarkProps) {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left "a" arch + sweeping diagonal into right bottom loop */}
      <path
        d="M14 23C14 14.5 21 9 29.5 9C36.8 9 41.2 13.5 44.5 21.5L54.2 44.5C57.2 51.2 62.5 55 69 55C76.5 55 81.5 49.5 81.5 42.2C81.5 35.6 77.2 31.8 68.5 28.4L61.2 25.5C55.5 23.2 53.5 20.4 53.5 16.8C53.5 12.2 57.6 9 63.5 9C70.2 9 75.2 13.2 76.5 19.5"
        stroke="currentColor"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left lower "a" bowl sweeping smoothly from arch to lower-left loop */}
      <path
        d="M41.5 17.5C39.2 23.5 34.5 26.8 25.5 30.2C15.8 33.8 11.5 38.2 11.5 44.2C11.5 50.8 17 55 24.8 55C32.2 55 37.8 50.5 42 43.2"
        stroke="currentColor"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface AswanWordmarkProps {
  markClassName?: string;
  textClassName?: string;
}

export function AswanWordmark({
  markClassName = "w-7 h-5 text-studio-green-bright",
  textClassName = "text-[15px]",
}: AswanWordmarkProps) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <AswanMark className={markClassName} />
      <span
        className={`font-sans tracking-[-0.02em] leading-none ${textClassName}`}
      >
        <span className="font-semibold text-studio-ink">aswan</span>
        <span className="font-normal text-studio-ink-muted">studio</span>
      </span>
    </span>
  );
}
