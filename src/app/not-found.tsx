import type { Metadata } from "next";
import Link from "next/link";
import { Comic } from "@/components/Comic";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-4 py-14 text-center">
      <Comic name="biene" className="h-52 w-auto sm:h-72" />
      <h1 className="h-section mt-8">Hier blüht nichts.</h1>
      <p className="lead mt-4 max-w-md">Auch eine Biene verfliegt sich mal. Diese Seite gibt es nicht oder nicht mehr.</p>
      <Link href="/#shop" className="pill mt-7 w-full max-w-xs">
        Zum Honig
      </Link>
    </main>
  );
}
