import React, { useEffect, useState } from "react";

const SemiCircleProgress = ({
  value = 8000,
  max = 100000,
  radius = 100,
  strokeWidth = 12,
}) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Checks if the `dark` class is on the root HTML element
    const darkMode = document.documentElement.classList.contains("dark");
    setIsDark(darkMode);
  }, []);

  if (value <= 100000) max = 100000;
  else if (value <= 500000) max = 500000;
  else if (value <= 1000000) max = 1000000;
  else max = 5000000;

  const percentage = Math.min(value / max, 1);
  const angle = percentage * 180;

  const center = radius;
  const r = radius - strokeWidth / 2;
  const borderGap = 6;
  const theta = Math.PI * percentage;
  const dotX = center + r * Math.cos(theta - Math.PI);
  const dotY = center + r * Math.sin(theta - Math.PI);

  // Theme-based color choices
  const colors = {
    track: isDark ? "#4B5563" : "#847691",
    progress: isDark ? "#C084FC" : "#E1C9F7",
    border: isDark ? "#6B7280" : "#F3E5FF",
    dot: isDark ? "#C084FC" : "#E1C9F7",
  };

  return (
    <svg
      width={radius * 5}
      height={radius + strokeWidth}
      viewBox={`-10 -10 ${radius * 2 + 20} ${radius + strokeWidth + 20}`}
    >
      {/* Outer Border */}
      <path
        d={describeArc(center, center, r + borderGap, 182, -2)}
        fill="none"
        stroke={colors.border}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Inner Border */}
      <path
        d={describeArc(center, center, r - borderGap, 180, 0)}
        fill="none"
        stroke={colors.border}
        strokeWidth={6}
      />

      {/* Track */}
      <path
        d={describeArc(center, center, r, 180, 0)}
        fill="none"
        stroke={colors.track}
        strokeWidth={strokeWidth}
      />

      {/* Progress */}
      <path
        d={describeArc(center, center, r, 180, 180 - angle)}
        fill="none"
        stroke={colors.progress}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Tracker Ball */}
      <circle cx={dotX} cy={dotY} r={10} fill={colors.dot} />
    </svg>
  );
};

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY - radius * Math.sin(angleInRadians),
  };
}

function describeArc(x, y, radius, startAngle, endAngle) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = Math.abs(endAngle - startAngle) <= 180 ? "0" : "1";
  return [
    "M",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(" ");
}

export default SemiCircleProgress;
