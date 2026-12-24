import type { Product } from "@/data/products";

// Nummer, unter der WhatsApp läuft: Ländervorwahl ohne "+" und ohne führende Null, nur Ziffern.
export const whatsappNumber = "4915901628592";

export const maxQuantity = 99;

export type Quantities = Record<string, number>;

export type OrderItem = { product: Product; quantity: number };

export function formatCents(cents: number) {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

export function formatPrice(product: Product) {
  return product.cents === null ? "Auf Anfrage" : formatCents(product.cents);
}

/** Grundpreis, alle Gläser mit festem Preis haben 500 g. */
export function formatBasePrice(product: Product) {
  return product.cents === null ? null : `${formatCents(product.cents * 2)} / kg`;
}

export function summarizeOrder(products: Product[], quantities: Quantities) {
  const items: OrderItem[] = products
    .map((product) => ({ product, quantity: quantities[product.id] ?? 0 }))
    .filter((item) => item.quantity > 0);

  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    totalCents: items.reduce((sum, item) => sum + (item.product.cents ?? 0) * item.quantity, 0),
    hasOpenPrices: items.some((item) => item.product.cents === null),
  };
}

export type OrderSummary = ReturnType<typeof summarizeOrder>;

export function formatTotal({ totalCents, hasOpenPrices }: OrderSummary) {
  if (!hasOpenPrices) return formatCents(totalCents);
  return totalCents === 0 ? "Preis auf Anfrage" : `${formatCents(totalCents)} + Preis auf Anfrage`;
}

export function whatsappOrderUrl(order: OrderSummary) {
  const lines = order.items.map(({ product, quantity }) => {
    const price =
      product.cents === null ? "Preis auf Anfrage" : formatCents(product.cents * quantity);
    return `• ${quantity} × ${product.name} (${product.size}): ${price}`;
  });
  const message = [
    "Hallo Herr Kustermann,",
    "ich möchte gerne bestellen:",
    "",
    ...lines,
    "",
    `Summe: ${formatTotal(order)}`,
    "",
    "Bitte geben Sie mir Bescheid, ob alles verfügbar ist und wie Abholung oder Versand klappt.",
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
