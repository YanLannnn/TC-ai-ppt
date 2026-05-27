"use client";

function AnimatedNumber({ value }: { value: number }) {
  return (
    <span key={value} className="inline-block animate-scale-pop tabular-nums">
      {value}
    </span>
  );
}

export { AnimatedNumber };
