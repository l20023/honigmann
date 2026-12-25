"use client";

import { useEffect } from "react";

/**
 * Streicht einmal über eine Überschrift, sobald sie ins Bild kommt, und noch einmal nach dem Sprung über einen Themenlink.
 * Per CSS mit :target ginge es nicht, weil Next beim Seitenwechsel die Adresse ändert, ohne dass der Browser ein Sprungziel setzt.
 */
export function TopicMarker() {
  useEffect(() => {
    const seen = new Set<Element>();
    const markers = [...document.querySelectorAll<HTMLElement>("main .marker")];
    let timer = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting && !seen.has(target)) mark(target as HTMLElement, "scroll");
        }
      },
      // Erst wenn die Überschrift ganz da ist, sonst läuft der Strich am unteren Rand ungesehen durch.
      { threshold: 1, rootMargin: "-64px 0px -15% 0px" },
    );
    const watch = () => markers.filter((marker) => !seen.has(marker)).forEach((marker) => observer.observe(marker));

    function mark(marker: HTMLElement, cause: "scroll" | "jump") {
      seen.add(marker);
      observer.unobserve(marker);
      delete marker.dataset.on;
      // Neu berechnen lassen, damit die Bewegung auch beim zweiten Tippen auf dasselbe Thema startet.
      marker.getBoundingClientRect();
      marker.dataset.on = cause;
    }

    function jump(hash: string) {
      const marker = hash ? document.getElementById(hash.slice(1))?.querySelector<HTMLElement>(".marker") : null;
      if (!marker) return false;
      mark(marker, "jump");
      // Auf dem Weg zum Ziel fliegen andere Überschriften vorbei. Die kommen erst dran, wenn man wirklich dort liest.
      observer.disconnect();
      window.clearTimeout(timer);
      timer = window.setTimeout(watch, 1500);
      return true;
    }

    function handleClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (link) jump(link.hash);
    }

    if (!jump(window.location.hash)) watch();
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
