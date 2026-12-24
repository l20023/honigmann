"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { maxQuantity, summarizeOrder, type OrderSummary, type Quantities } from "@/data/order";
import { products } from "@/data/products";

type Contact = { topic: "order" | "question"; isOpen: boolean };

type Cart = {
  quantities: Quantities;
  order: OrderSummary;
  addToCart: (id: string, quantity: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  /** Auswahl WhatsApp, Anruf oder E-Mail, entweder für die Bestellung oder für eine Frage. */
  contact: Contact;
  openContact: (topic: Contact["topic"]) => void;
  closeContact: () => void;
};

const CartContext = createContext<Cart | null>(null);

// Der Warenkorb lebt nur im Speicher und ist nach dem Neuladen leer. So steht es auch im Datenschutz.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [isOpen, setOpen] = useState(false);
  const [contact, setContact] = useState<Contact>({ topic: "question", isOpen: false });

  const openContact = useCallback((topic: Contact["topic"]) => setContact({ topic, isOpen: true }), []);
  // Das Thema bleibt beim Schließen stehen. Sonst ändert sich der Link, bevor der Browser ihn öffnet.
  const closeContact = useCallback(() => setContact((current) => ({ ...current, isOpen: false })), []);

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
    () => ({ quantities, order: summarizeOrder(products, quantities), addToCart, setQuantity, isOpen, setOpen, contact, openContact, closeContact }),
    [quantities, addToCart, setQuantity, isOpen, contact, openContact, closeContact],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart braucht den CartProvider");
  return cart;
}
