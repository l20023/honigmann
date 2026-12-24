"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/Cart";
import { email, formatTotal, mailUrl, phone, phoneHref, whatsappUrl } from "@/data/order";

const icons = {
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8.2 18.8L4 20zM9 8.6c0 3.4 3 6.4 6.4 6.4l.9-1.8-2-1.1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1.1-2L9 8.6z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.5 1.5C10.5 20.5 3.5 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4z",
  mail: "M3.5 6h17v12.5h-17zM3.5 6.5l8.5 6.5 8.5-6.5",
};

/** Auswahl, wie es weitergeht: Jeder Eintrag öffnet direkt WhatsApp, das Telefon oder das Mailprogramm. */
export function ContactSheet() {
  const { order, contact, setContact, setOpen } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = contact !== null;
  const cart = contact === "order" ? order : null;
  const close = () => setContact(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const ways = [
    {
      icon: icons.whatsapp,
      label: "WhatsApp",
      hint: cart ? "Text ist schon fertig" : "Nachricht schreiben",
      href: whatsappUrl(cart),
      external: true,
    },
    { icon: icons.phone, label: "Anrufen", hint: phone, href: phoneHref },
    {
      icon: icons.mail,
      label: "E-Mail",
      hint: cart ? "Text ist schon fertig" : email,
      href: mailUrl(cart),
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      onClose={close}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="sheet m-0 mt-auto w-full max-w-none rounded-t-3xl border-[1.5px] border-b-0 border-ink bg-card p-0 text-ink sm:m-auto sm:w-[27rem] sm:rounded-3xl sm:border-b-[1.5px]"
    >
      <div className="px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
        <div className="flex items-start justify-between gap-4">
          <h2 id="contact-title" className="h-sub">
            {cart ? "Wie möchtest du bestellen?" : "Wie möchtest du mich erreichen?"}
          </h2>
          <button type="button" onClick={close} aria-label="Auswahl schließen" className="-mr-2 -mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {cart && (
          <p className="mt-2 text-sm">
            {cart.count} Artikel, {formatTotal(cart)}
          </p>
        )}
        <ul className="mt-5 space-y-4">
          {ways.map((way, index) => (
            <li key={way.label}>
              <a
                href={way.href}
                onClick={close}
                {...(way.external && { target: "_blank", rel: "noopener noreferrer" })}
                className={`pill !min-h-[4.25rem] w-[calc(100%-4px)] !justify-start gap-4 !px-5 !text-left ${index > 0 ? "pill-plain" : ""}`}
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                  <path d={way.icon} />
                </svg>
                <span>
                  <span className="block leading-tight">{way.label}</span>
                  <span className="mt-1 block text-sm font-normal leading-tight">{way.hint}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-snug">
          {cart && "Unverbindliche Anfrage. "}
          <Link
            href="/datenschutz#whatsapp"
            onClick={() => {
              close();
              setOpen(false);
            }}
            className="textlink"
          >
            Datenschutz
          </Link>
        </p>
      </div>
    </dialog>
  );
}
