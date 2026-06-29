import React from "react";
import { twMerge } from "tailwind-merge";

export function AnimatedGradientText({
  children,
  className,
  colorFrom,
  colorTo,
  speed = 2,
}) {
  return (
    <span
      className={twMerge(
        "inline-block bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-text px-[0.25em] -mx-[0.25em]",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(to right, ${colorFrom}, ${colorTo}, ${colorFrom})`,
        animationDuration: `${speed}s`,
      }}
    >
      {children}
    </span>
  );
}
