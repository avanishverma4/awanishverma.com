"use client";

import { MoonIcon, SunIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { useRef, useSyncExternalStore } from "react";
import { themeStorageKey, ui } from "@/content/site";
import { DURATION, EASE, reducedMotion, gsap, useGSAP } from "./motion";
import { iconButton } from "./ui";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  // Server snapshot matches the SSR default (dark) so hydration never mismatches.
  const dark = useSyncExternalStore(subscribe, isDark, () => true);
  const next = dark ? "light" : "dark";
  const button = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);

  // Rotate the new icon in after each switch; not on first render or under reduced motion.
  useGSAP(
    () => {
      if (!toggled.current) {
        toggled.current = true;
        return;
      }
      const icon = button.current?.querySelector("svg");
      if (!icon || reducedMotion()) return;
      gsap.fromTo(icon, { rotate: -90, scale: 0.6 }, { rotate: 0, scale: 1, duration: DURATION.base, ease: EASE });
    },
    { dependencies: [dark] },
  );

  return (
    <button
      ref={button}
      type="button"
      aria-label={`${ui.header.switchTo}${next} mode`}
      onClick={() => {
        // Colour transitions are held for the switch (.theme-switching in globals.css) and
        // released once the new theme has painted.
        const root = document.documentElement;
        root.classList.add("theme-switching");
        root.classList.toggle("dark", !dark);
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
        try {
          localStorage.setItem(themeStorageKey, next);
        } catch {}
      }}
      className={iconButton}
    >
      {dark ? (
        <PikaIcon icon={SunIcon} size={18} />
      ) : (
        <PikaIcon icon={MoonIcon} size={18} />
      )}
    </button>
  );
}
