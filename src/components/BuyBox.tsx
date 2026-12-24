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
        className="pill mb-1 mt-5 !min-h-14 w-[calc(100%-4px)] whitespace-nowrap !px-3 max-[359px]:text-sm"
      >
        <span>
          In den Warenkorb
          {product.cents !== null && (
            <>
              {" · "}
              <RollingNumber value={product.cents * quantity} text={formatCents(product.cents * quantity)} />
            </>
          )}
        </span>
      </button>
    </div>
  );
}
