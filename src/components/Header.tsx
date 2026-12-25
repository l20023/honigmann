"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/Cart";

const links = [
  { href: "/#shop", label: "Shop" },
  { href: "/honigwissen", label: "Honigwissen" },
  { href: "/ueber-mich", label: "Über mich" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { order, setOpen: setCartOpen, openContact } = useCart();
  const close = () => setOpen(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header onKeyDown={(event) => event.key === "Escape" && close()} className="sticky top-0 z-50 h-16 border-b dash bg-ivory">
      <div className="mx-auto grid h-full max-w-[83rem] grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6">
        <div>
          <button
            type="button"
            className="press -ml-1 flex h-12 w-12 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((current) => !current)}
          >
            <svg viewBox="0 0 24 24" data-open={open} className="burger h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 7h18" />
              <path d="M3 12h18" />
              <path d="M3 17h18" />
            </svg>
          </button>
          <nav className="hidden lg:block" aria-label="Hauptnavigation">
            <ul className="flex gap-4 whitespace-nowrap xl:gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="py-3 font-bold decoration-2 underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={() => openContact("question")} aria-haspopup="dialog" className="font-bold decoration-2 underline-offset-4 hover:underline">
                  Kontakt
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <Link href="/" onClick={close} aria-label="Imkerei Kustermann, Startseite" className="flex items-center gap-2 py-2 sm:gap-2.5">
          <Image src="/logo-teck.svg" alt="" width={1288} height={949} priority className="h-9 w-auto max-[359px]:h-7 sm:h-11" />
          <span className="font-logo text-[1.65rem] leading-none max-[359px]:text-[1.35rem] sm:text-3xl">Kustermann</span>
        </Link>
        <button
          type="button"
          onClick={() => {
            close();
            setCartOpen(true);
          }}
          aria-label={`Warenkorb öffnen, ${order.count} Artikel`}
          className="press flex h-11 items-center justify-self-end whitespace-nowrap rounded-full px-2 font-bold md:border-[1.5px] md:border-ink md:bg-card md:px-5"
        >
          <span className="hidden md:inline">Warenkorb&nbsp;</span>[{order.count}]
        </button>
      </div>
      {/* Bleibt immer im Dokument, damit es auch weich ausblenden kann. Geschlossen ist es per visibility unerreichbar. */}
      <nav
        id="mobile-menu"
        aria-label="Hauptnavigation"
        data-open={open}
        className="menu fixed inset-x-0 bottom-0 top-16 overflow-y-auto overscroll-contain bg-ivory px-5 pt-4 lg:hidden"
      >
        <ul className="divide-y divide-dashed divide-ink">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={close} className="title block py-5 text-5xl">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                close();
                openContact("question");
              }}
              aria-haspopup="dialog"
              className="title block w-full py-5 text-left text-5xl"
            >
              Kontakt
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
