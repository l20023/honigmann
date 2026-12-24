"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { maxQuantity, summarizeOrder, type OrderSummary, type Quantities } from "@/data/order";
import { products } from "@/data/products";

type Contact = "order" | "question" | null;

type Cart = {
  quantities: Quantities;
  order: OrderSummary;
  addToCart: (id: string, quantity: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  /** Auswahl WhatsApp, Anruf oder E-Mail: für die Bestellung, für eine Frage oder geschlossen. */
  contact: Contact;
  setContact: (contact: Contact) => void;
};

const CartContext = createContext<Cart | null>(null);

// Der Warenkorb lebt nur im Speicher und ist nach dem Neuladen leer. So steht es auch im Datenschutz.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [isOpen, setOpen] = useState(false);
  const [contact, setContact] = useState<Contact>(null);

  const setQuantity = useCallback(
    (id: string, quantity: number) => setQuantities((current) => ({ ...current, [id]: quantity })),
    [],
  );
  const addToCart = useCallback(
    (id: string, quantity: number) => {
      setQuantities((current) => ({
        ...current,
        [id]: Math.min(maxQuantity, (current[id] ?? 0) + quantity),
      }));
      setOpen(true);
    },
    [],
  );
  const value = useMemo(
    () => ({ quantities, order: summarizeOrder(products, quantities), addToCart, setQuantity, isOpen, setOpen, contact, setContact }),
    [quantities, addToCart, setQuantity, isOpen, contact],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart braucht den CartProvider");
  return cart;
}
