"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/Cart";
import { Comic } from "@/components/Comic";
import { ProductVisual } from "@/components/ProductVisual";
import { QuantityStepper } from "@/components/QuantityStepper";
import { RollingNumber } from "@/components/RollingNumber";
import { useDialog } from "@/components/useDialog";
import { formatCents, formatPrice, formatTotal } from "@/data/order";
import { productById, products } from "@/data/products";

export function CartDrawer() {
  const { order, quantities, addToCart, added, setQuantity, isOpen, setOpen, openContact } = useCart();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const close = () => setOpen(false);

  const dialog = useDialog(isOpen, close);

  // Das neue Glas fällt in sein Feld. So sieht man sofort, was dazugekommen ist.
  useEffect(() => {
    if (!added) return;
    const row = document.getElementById(`cart-${added.id}`);
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row?.scrollIntoView({ block: "nearest", behavior: isCalm ? "auto" : "smooth" });
    if (isCalm) return;
    row?.querySelector("[data-visual]")?.animate(
      [
        { transform: "translateY(-105%)", easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { transform: "translateY(0)", offset: 0.6, easing: "ease-out" },
        { transform: "translateY(-5%)", offset: 0.8, easing: "ease-in" },
        { transform: "translateY(0)" },
      ],
      { duration: 420, delay: 140, fill: "backwards" },
    );
  }, [added]);

  const inCart = (id: string) => (quantities[id] ?? 0) > 0;
  const suggestion =
    order.items.map(({ product }) => productById(product.pair)).find((product) => product && !inCart(product.id)) ??
    products.find((product) => !inCart(product.id));

  return (
    <dialog
      {...dialog}
      aria-labelledby="cart-title"
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-none overflow-hidden border-ink bg-card p-0 text-ink sm:w-[27rem] sm:border-l-[1.5px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b-[1.5px] border-ink bg-honey px-5">
          <h2 id="cart-title" ref={headingRef} tabIndex={-1} className="font-bold focus:outline-none">
            Warenkorb (<RollingNumber value={order.count} />)
          </h2>
          <button type="button" onClick={close} className="press -mr-2 min-h-11 px-2 font-bold">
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
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
              <ul>
                {order.items.map(({ product, quantity }) => (
                  <li key={product.id} id={`cart-${product.id}`} className="flex gap-4 border-b dash py-5">
                    <div style={{ backgroundColor: product.look.tile }} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl">
                      <div data-visual className="absolute inset-0">
                        <ProductVisual product={product} sizes="96px" />
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-baseline justify-between gap-x-3 max-[379px]:flex-wrap">
                        <p className="font-bold leading-tight">{product.name}</p>
                        <p className="shrink-0 leading-tight">
                          {product.cents === null ? (
                            formatPrice(product)
                          ) : (
                            <RollingNumber value={product.cents * quantity} text={formatCents(product.cents * quantity)} />
                          )}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-x-2 pt-3 max-[359px]:flex-wrap">
                        <QuantityStepper name={product.name} quantity={quantity} onChange={(next) => setQuantity(product.id, next)} />
                        <button
                          type="button"
                          aria-label={`${product.name} entfernen`}
                          onClick={async (event) => {
                            await collapse(event.currentTarget.closest("li"));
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
                <div style={{ backgroundColor: suggestion.look.tile }} className="mt-6 flex gap-4 rounded-3xl p-3">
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
                <span className="text-right">
                  <RollingNumber value={order.totalCents} text={formatTotal(order)} />
                </span>
              </p>
              <button type="button" onClick={() => openContact("order")} aria-haspopup="dialog" className="pill mt-3 !min-h-14 w-[calc(100%-4px)]">
                Bestellen
              </button>
              <p className="mt-4 text-center text-sm [@media(max-height:480px)]:hidden">Per WhatsApp, Telefon oder E-Mail</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

/** Die Zeile klappt zu, damit die anderen nachrücken statt zu springen. */
async function collapse(row: HTMLElement | null) {
  if (!row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  row.style.overflow = "hidden";
  await row.animate(
    [
      { height: `${row.offsetHeight}px` },
      { height: 0, paddingTop: 0, paddingBottom: 0, borderBottomWidth: 0, opacity: 0 },
    ],
    { duration: 200, easing: "cubic-bezier(0.3, 0.2, 0.6, 1)", fill: "forwards" },
  ).finished;
}
