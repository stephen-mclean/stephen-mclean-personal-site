"use client";

import { animate, inView, stagger } from "motion";
import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Selector for descendants to reveal one after another instead of the whole block. */
  items?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Fades content up as it scrolls into view. The server HTML is always fully
 * visible: only blocks that start below the fold get hidden, and only once
 * JavaScript has loaded.
 */
export function Reveal({ children, className, items }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const targets = items ? Array.from(element.querySelectorAll<HTMLElement>(items)) : [element];
    animate(targets, { opacity: 0, y: 14 }, { duration: 0 });

    const stop = inView(
      element,
      () => {
        animate(
          targets,
          { opacity: 1, y: 0 },
          { duration: 0.7, ease: EASE, delay: items ? stagger(0.08) : 0 },
        );
        stop();
      },
      { amount: 0.15 },
    );
    return stop;
  }, [items]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
