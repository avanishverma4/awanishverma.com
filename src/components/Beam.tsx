"use client";

import { BorderBeam, type BorderBeamSize } from "border-beam";
import { useEffect, useState, type ReactNode } from "react";

// An animated glow that rides around the border of its one child (border-beam, which ships without
// a "use client" directive, so it is wrapped here). Its own `theme="auto"` follows the OS setting,
// but the site's theme is the `dark` class on <html> (the toggle can override the OS), so this
// watches that class. The library pauses its animation under prefers-reduced-motion.
//
// `hover`: the beam only runs while the pointer is over the child or focus is inside it, so a grid
// of cards does not glow all at once. Not for [data-hover="card"] tiles: they lift and tilt, which
// would pull them off the beam, and their spotlight already marks the hovered card.
export function Beam({
  children,
  size = "md",
  strength = 0.7,
  hover = false,
  className,
}: {
  children: ReactNode;
  size?: BorderBeamSize;
  strength?: number;
  hover?: boolean;
  className?: string;
}) {
  const dark = useDarkClass();
  const [engaged, setEngaged] = useState(false);
  const handlers = hover
    ? {
        onPointerEnter: () => setEngaged(true),
        onPointerLeave: () => setEngaged(false),
        onFocus: () => setEngaged(true),
        onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEngaged(false);
        },
      }
    : {};

  return (
    <BorderBeam
      size={size}
      colorVariant="colorful"
      strength={strength}
      theme={dark ? "dark" : "light"}
      active={hover ? engaged : true}
      className={className}
      {...handlers}
    >
      {children}
    </BorderBeam>
  );
}

function useDarkClass() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return dark;
}
