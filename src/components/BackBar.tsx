"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Weg durch die Seite seit dem ersten Aufruf. Der letzte Eintrag ist die aktuelle Seite.
let trail: string[] = [];

/** Merkt sich, welche Seiten besucht wurden. Sitzt im Layout, damit nichts verloren geht. */
export function TrailTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (trail.at(-1) === pathname) return;
    trail = trail.at(-2) === pathname ? trail.slice(0, -1) : [...trail, pathname];
  }, [pathname]);
  return null;
}

/** Zurück zur vorigen Seite. Wer direkt über einen Link kommt, landet im Shop. */
export function BackBar() {
  const router = useRouter();
  return (
    <div className="sticky top-16 z-20 border-b dash bg-ivory">
      <div className="mx-auto max-w-[90rem] px-[1.125rem] sm:px-6">
        <Link
          href="/#shop"
          onClick={(event) => {
            if (trail.length < 2 || event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            router.back();
          }}
          className="press inline-flex h-12 items-center gap-2 pr-4 font-bold decoration-2 underline-offset-4 hover:underline"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12H4M10 6l-6 6 6 6" />
          </svg>
          Zurück
        </Link>
      </div>
    </div>
  );
}
