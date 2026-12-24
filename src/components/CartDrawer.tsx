"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/Cart";
import { Comic } from "@/components/Comic";
import { ProductVisual } from "@/components/ProductVisual";
import { QuantityStepper } from "@/components/QuantityStepper";
import { formatCents, formatPrice, formatTotal, whatsappOrderUrl } from "@/data/order";
import { productById, products } from "@/data/products";

export function CartDrawer() {
  const { order, quantities, addToCart, setQuantity, isOpen, setOpen } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const inCart = (id: string) => (quantities[id] ?? 0) > 0;
  const suggestion =
    order.items.map(({ product }) => productById(product.pair)).find((product) => product && !inCart(product.id)) ??
    products.find((product) => !inCart(product.id));

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={close}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-none overflow-hidden border-ink bg-card p-0 text-ink sm:w-[27rem] sm:border-l-[1.5px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b-[1.5px] border-ink bg-honey px-5">
          <h2 id="cart-title" ref={headingRef} tabIndex={-1} className="font-bold focus:outline-none">
            Warenkorb ({order.count})
          </h2>
          <button type="button" onClick={close} className="-mr-2 min-h-11 px-2 font-bold">
            Schließen
          </button>
        </div>

        {order.count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <Comic name="glas" className="h-52 w-auto" />
            <p className="title mt-6 text-4xl">Noch nichts drin.</p>
            <Link href="/#shop" onClick={close} className="pill mt-6 w-full max-w-xs">
              Zum Honig
            </Link>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
              <ul>
                {order.items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 border-b dash py-5">
                    <div style={{ backgroundColor: product.look.tile }} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl">
                      <ProductVisual product={product} sizes="96px" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <p className="font-bold leading-tight">{product.name}</p>
                        <p className="shrink-0">
                          {product.cents === null ? formatPrice(product) : formatCents(product.cents * quantity)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <QuantityStepper name={product.name} quantity={quantity} onChange={(next) => setQuantity(product.id, next)} />
                        <button
                          type="button"
                          aria-label={`${product.name} entfernen`}
                          onClick={() => {
                            setQuantity(product.id, 0);
                            // Der Knopf verschwindet, deshalb bekommt die Überschrift den Fokus.
                            headingRef.current?.focus();
                          }}
                          className="textlink min-h-11 text-sm"
                        >
                          Entfernen
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {suggestion && (
                <div style={{ backgroundColor: suggestion.look.tile }} className="mt-6 flex gap-4 rounded-2xl p-3">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-card">
                    <ProductVisual product={suggestion} sizes="96px" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="font-bold leading-tight">Dazu {suggestion.name}?</p>
                    <p className="mt-1 text-sm">{formatPrice(suggestion)}</p>
                    <button type="button" onClick={() => addToCart(suggestion.id, 1)} className="pill pill-plain mb-1 mr-1 mt-auto !min-h-11 self-end !px-4 text-sm">
                      Dazulegen
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="shrink-0 border-t dash px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              <p className="flex justify-between gap-4 font-bold">
                <span>Summe</span>
                <span className="text-right">{formatTotal(order)}</span>
              </p>
              <a href={whatsappOrderUrl(order)} target="_blank" rel="noopener noreferrer" className="pill mt-3 !min-h-14 w-[calc(100%-4px)]">
                Per WhatsApp bestellen
              </a>
              <p className="mt-4 text-sm leading-snug">
                Unverbindliche Anfrage. Du schickst die fertige Nachricht selbst ab.{" "}
                <Link href="/datenschutz#whatsapp" onClick={close} className="textlink">
                  Datenschutz
                </Link>
              </p>
              <p className="mt-1 text-sm">
                <a href="#kontakt" onClick={close} className="textlink">
                  Lieber anrufen oder mailen?
                </a>
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
