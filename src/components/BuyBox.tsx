"use client";

import { useState } from "react";
import { useCart } from "@/components/Cart";
import { QuantityStepper } from "@/components/QuantityStepper";
import { RollingNumber } from "@/components/RollingNumber";
import { formatCents } from "@/data/order";
import type { Product } from "@/data/products";

/** Menge wählen und in den Warenkorb legen. */
export function BuyBox({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-bold">Menge</p>
        <QuantityStepper name={product.name} quantity={quantity} onChange={setQuantity} />
      </div>
      <button
        type="button"
        onClick={() => {
          addToCart(product.id, quantity);
          setQuantity(1);
        }}
        className="pill mb-1 mt-5 !min-h-14 w-[calc(100%-4px)] whitespace-nowrap !px-6 max-[359px]:!px-4 max-[359px]:text-sm md:!px-4 md:text-sm lg:!px-6 lg:text-base"
      >
        <span className="flex w-full items-center justify-between gap-2">
          <span>In den Warenkorb</span>{" "}
          {product.cents !== null && <RollingNumber value={product.cents * quantity} text={formatCents(product.cents * quantity)} />}
        </span>
      </button>
    </div>
  );
}
