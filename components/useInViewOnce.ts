"use client";

import { useEffect } from "react";

type Handler = () => void;

const handlers = new WeakMap<Element, Handler>();

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const h = handlers.get(entry.target);
        if (h) {
          handlers.delete(entry.target);
          observer?.unobserve(entry.target);
          h();
        }
      }
    },
    {
      rootMargin: "0px 0px -15% 0px",
      threshold: 0.15
    }
  );
  return observer;
}

export function useInViewOnce(
  element: Element | null,
  enabled: boolean,
  onEnter: () => void
) {
  useEffect(() => {
    if (!enabled || !element || typeof window === "undefined") return;
    const obs = getObserver();
    handlers.set(element, onEnter);
    obs.observe(element);
    return () => {
      handlers.delete(element);
      obs.unobserve(element);
    };
  }, [element, enabled, onEnter]);
}

