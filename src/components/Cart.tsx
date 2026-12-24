"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { maxQuantity, summarizeOrder, type OrderSummary, type Quantities } from "@/data/order";
import { products } from "@/data/products";
import { cartKey, loadCart, saveCart } from "@/data/savedCart";

type Contact = { topic: "order" | "question"; isOpen: boolean };

type Cart = {
  quantities: Quantities;
  order: OrderSummary;
  addToCart: (id: string, quantity: number) => void;
  /** Zuletzt hineingelegt. Bei jedem Hinzufügen ein neues Objekt, damit die Bewegung neu startet. */
  added: { id: string } | null;
  setQuantity: (id: string, quantity: number) => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  /** Auswahl WhatsApp, Anruf oder E-Mail, entweder für die Bestellung oder für eine Frage. */
  contact: Contact;
  openContact: (topic: Contact["topic"]) => void;
  closeContact: () => void;
};

const CartContext = createContext<Cart | null>(null);

// Der Warenkorb wird im Browser gemerkt, siehe savedCart.ts. So steht es auch im Datenschutz.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const latest = useRef<Quantities>({});
  const [added, setAdded] = useState<Cart["added"]>(null);
  const [isOpen, setOpen] = useState(false);
  const [contact, setContact] = useState<Contact>({ topic: "question", isOpen: false });

  const openContact = useCallback((topic: Contact["topic"]) => setContact({ topic, isOpen: true }), []);
  // Das Thema bleibt beim Schließen stehen. Sonst ändert sich der Link, bevor der Browser ihn öffnet.
  const closeContact = useCallback(() => setContact((current) => ({ ...current, isOpen: false })), []);

  // Wer mit dem Zurück-Knopf des Handys die Seite wechselt, soll dort keinen offenen Warenkorb vorfinden.
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
    closeContact();
  }, [pathname, closeContact]);

  // Erst nach dem Laden lesen, der Server kennt den Warenkorb nicht. Danach gleichen sich offene Tabs ab.
  useEffect(() => {
    const load = () => {
      latest.current = loadCart();
      setQuantities(latest.current);
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === cartKey || event.key === null) load();
    };
    load();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    latest.current = { ...latest.current, [id]: quantity };
    setQuantities(latest.current);
    saveCart(latest.current);
  }, []);
  const addToCart = useCallback(
    (id: string, quantity: number) => {
      setQuantity(id, Math.min(maxQuantity, (latest.current[id] ?? 0) + quantity));
      setAdded({ id });
      setOpen(true);
    },
    [setQuantity],
  );
  const value = useMemo(
    () => ({ quantities, order: summarizeOrder(products, quantities), addToCart, added, setQuantity, isOpen, setOpen, contact, openContact, closeContact }),
    [quantities, addToCart, added, setQuantity, isOpen, contact, openContact, closeContact],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart braucht den CartProvider");
  return cart;
}
