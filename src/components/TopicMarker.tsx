"use client";

import { useEffect } from "react";

/**
 * Streicht nach dem Sprung zu einem Thema einmal über dessen Überschrift. Per CSS mit :target ginge es nicht,
 * weil Next beim Seitenwechsel die Adresse ändert, ohne dass der Browser ein Sprungziel setzt.
 */
export function TopicMarker() {
  useEffect(() => {
    function mark(hash: string) {
      const marker = hash ? document.getElementById(hash.slice(1))?.querySelector<HTMLElement>(".marker") : null;
      if (!marker) return;
      delete marker.dataset.on;
      // Neu berechnen lassen, damit die Bewegung auch beim zweiten Tippen auf dasselbe Thema startet.
      marker.getBoundingClientRect();
      marker.dataset.on = "";
    }
    function handleClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (link) mark(link.hash);
    }
    mark(window.location.hash);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
