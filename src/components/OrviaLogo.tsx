import React from "react";

interface OrviaLogoProps {
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function FourPointStar({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function OrviaOrbitMark({
  className = "w-10 h-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 76 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="orvia-ring-grad"
          x1="8"
          y1="40"
          x2="66"
          y2="8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#BFC4CC" />
          <stop offset="45%" stopColor="#F4F1FB" />
          <stop offset="78%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <ellipse
        cx="35"
        cy="26"
        rx="26"
        ry="12.5"
        transform="rotate(-24 35 26)"
        stroke="url(#orvia-ring-grad)"
        strokeWidth="2.8"
      />
      <ellipse
        cx="35"
        cy="26"
        rx="26"
        ry="12.5"
        transform="rotate(-24 35 26)"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      <path
        d="M59 4C59.5 8.6 62.4 11.5 67 12C62.4 12.5 59.5 15.4 59 20C58.5 15.4 55.6 12.5 51 12C55.6 11.5 58.5 8.6 59 4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function OrviaLogo({
  showSubtext = false,
  size = "md",
  className = "",
}: OrviaLogoProps) {
  const markSize =
    size === "sm"
      ? "w-8 h-5"
      : size === "lg"
        ? "w-14 h-9"
        : "w-10 h-7";
  const textSize =
    size === "sm"
      ? "text-sm tracking-[0.42em]"
      : size === "lg"
        ? "text-2xl tracking-[0.46em]"
        : "text-base tracking-[0.44em]";

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}>
      <OrviaOrbitMark className={`shrink-0 ${markSize}`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-light text-lavender-mist uppercase whitespace-nowrap ${textSize}`}
        >
          ORVI<span className="inline-block">Λ</span>
        </span>
        {showSubtext && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.38em] text-silver/80 whitespace-nowrap">
            Smart Ring
          </span>
        )}
      </span>
    </span>
  );
}
