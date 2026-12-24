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
    <li className="card relative flex flex-col text-center">
      <div style={{ backgroundColor: product.look.tile }} className="card-tile relative aspect-[4/5] overflow-hidden lg:aspect-square rounded-2xl">
        <div className="card-art absolute inset-x-0 bottom-0 top-9 lg:top-10">
          <ProductVisual product={product} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" />
        </div>
        <span className="tag absolute left-2.5 top-2.5 whitespace-nowrap text-xs max-[359px]:px-2 max-[359px]:text-[0.68rem]">{product.tag}</span>
      </div>
      <h3 className="h-item mt-3">
        <Link href={`/produkt/${product.id}`} className="after:absolute after:inset-0">
          {product.name.replace(/ \(.*\)$/, "")}
        </Link>
      </h3>
      <p className="mt-1.5 text-sm">{product.size}</p>
      <p className="mb-3 mt-1 font-bold">
        {formatPrice(product)}
        {basePrice && <span className="block text-xs font-normal">{basePrice}</span>}
      </p>
      <button
        type="button"
        onClick={() => addToCart(product.id, 1)}
        aria-label={`${product.name} in den Warenkorb`}
        className="pill z-10 mx-auto mb-1 mt-auto w-[calc(100%-4px)] max-w-64 !px-1 text-sm max-[359px]:text-xs"
      >
        In den Warenkorb
      </button>
    </li>
  );
}
