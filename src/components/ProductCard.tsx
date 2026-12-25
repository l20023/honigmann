"use client";

import Link from "next/link";
import { useCart } from "@/components/Cart";
import { ProductVisual } from "@/components/ProductVisual";
import { formatBasePrice, formatPrice } from "@/data/order";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const basePrice = formatBasePrice(product);

  return (
    <li className="card relative flex flex-col">
      <div style={{ backgroundColor: product.look.tile }} className="card-tile relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-square">
        <div className={`card-art absolute inset-x-0 bottom-0 ${product.group === "honig" ? "top-9 lg:top-10" : "top-0"}`}>
          <ProductVisual product={product} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" />
        </div>
        {product.group === "honig" && (
          <span className="tag absolute left-2.5 top-2.5 whitespace-nowrap text-xs max-[359px]:px-2 max-[359px]:text-[0.7rem]">{product.tag}</span>
        )}
      </div>
      <h3 className="h-item mt-3">
        <Link href={`/produkt/${product.id}`} className="after:absolute after:inset-0">
          {product.name.replace(/ \(.*\)$/, "")}
        </Link>
      </h3>
      <p className="mt-1.5 text-sm leading-snug">{product.short}</p>
      <p className="mt-auto pt-3 font-bold">{formatPrice(product)}</p>
      <p className="mb-3 text-xs leading-normal">
        {basePrice ? (
          <>
            <span className="whitespace-nowrap">{product.size},</span> <span className="whitespace-nowrap">{basePrice}</span>
          </>
        ) : (
          product.size
        )}
      </p>
      <button
        type="button"
        onClick={() => addToCart(product.id, 1)}
        aria-label={`${product.name} in den Warenkorb`}
        className="pill z-10 mb-1 w-[calc(100%-4px)] !px-1 text-sm max-[359px]:text-xs"
      >
        In den Warenkorb
      </button>
    </li>
  );
}
