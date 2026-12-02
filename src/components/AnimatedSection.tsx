"use client";

import { type ReactNode, useCallback, useState } from "react";

const variantClass: Record<string, string> = {
  fadeUp: "reveal-fade-up",
  fadeIn: "reveal-fade-in",
  scaleIn: "reveal-scale-in",
  slideLeft: "reveal-slide-left",
  slideRight: "reveal-slide-right",
};

function useReveal(margin = "-80px") {
  const [visible, setVisible] = useState(false);

  const ref = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || visible) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        },
        { rootMargin: margin }
      );
      obs.observe(el);
    },
    [margin, visible]
  );

  return { ref, visible };
}

export function AnimatedSection({
  children,
  className = "",
  variant = "fadeUp",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variantClass;
  delay?: number;
}) {
  const { ref, visible } = useReveal();
  const cls = variantClass[variant] || "reveal-fade-up";

  return (
    <div
      ref={ref}
      className={`reveal ${cls} ${visible ? "visible" : ""} ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}

export function StaggerContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal("-60px");

  return (
    <div ref={ref} className={`stagger-container ${visible ? "stagger-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`stagger-item ${className}`}>
      {children}
    </div>
  );
}
