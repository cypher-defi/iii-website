"use client";

import { useEffect, useRef, CSSProperties, ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  animation?: "fade-in-up" | "fade-in";
  delay?: number;
  threshold?: number;
  className?: string;
}

export default function AnimateOnScroll({
  children,
  animation = "fade-in-up",
  delay = 0,
  threshold = 0.1,
  className = "",
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    let classified = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const belowFold = entry.boundingClientRect.top >= window.innerHeight;
        // Hide only blocks still fully below the fold on the first report, so
        // nothing on screen disappears and nothing is hidden if it never fires.
        if (!classified && !entry.isIntersecting && belowFold) {
          el.dataset.reveal = "hidden";
        } else if (entry.isIntersecting || !classified) {
          if (el.dataset.reveal === "hidden") el.dataset.reveal = "shown";
          observer.disconnect();
        }
        classified = true;
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-animation={animation}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
