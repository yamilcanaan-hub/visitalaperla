import React from "react";
import { twMerge } from "tailwind-merge";

export function AnimatedGradientText({
  children,
  className,
  colorFrom,
  colorTo,
  colorVia,
  speed = 2,
}) {
  const gradient = colorVia 
    ? `linear-gradient(to right, ${colorFrom}, ${colorVia}, ${colorTo}, ${colorVia}, ${colorFrom})`
    : `linear-gradient(to right, ${colorFrom}, ${colorTo}, ${colorFrom})`;

  return (
    <span
      className={twMerge(
        "inline-block bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-text px-[0.25em] -mx-[0.25em]",
        className
      )}
      style={{
        backgroundImage: gradient,
        animationDuration: `${speed}s`,
      }}
    >
      {children}
    </span>
  );
}
