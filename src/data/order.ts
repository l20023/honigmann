import type { Product } from "@/data/products";

// Nummer, unter der WhatsApp läuft: Ländervorwahl ohne "+" und ohne führende Null, nur Ziffern.
export const whatsappNumber = "4915901628592";

export const phone = "+49 7021 9825382";
export const phoneHref = "tel:+4970219825382";
export const email = "honigmann@ymail.com";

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

/** „Met (Honigwein)“ wird zu „Met“, damit keine zwei Klammern hintereinander stehen. */
const shortName = (product: Product) => product.name.replace(/ \(.*\)$/, "");

/** Fertiger Text für WhatsApp und E-Mail. Ohne Bestellung endet er dort, wo die Frage hinkommt. */
function messageText(order: OrderSummary | null) {
  if (!order) return "Hallo Thomas,\n\nich habe eine Frage zu deinem Honig:\n";
  const lines = order.items.map(({ product, quantity }) => {
    const price = product.cents === null ? "" : `: ${formatCents(product.cents * quantity)}`;
    return `${quantity} × ${shortName(product)} (${product.size})${price}`;
  });
  const open = new Intl.ListFormat("de").format(
    order.items.filter(({ product }) => product.cents === null).map(({ product }) => shortName(product)),
  );
  return [
    "Hallo Thomas,",
    "",
    "ich möchte gerne bestellen:",
    "",
    ...lines,
    "",
    ...(order.totalCents > 0 ? [`${open ? "Zwischensumme" : "Summe"}: ${formatCents(order.totalCents)}`, ""] : []),
    ...(open ? [`Sag mir bitte noch den Preis für ${open}.`] : []),
    "Ist alles da? Dann lass uns Abholung oder Versand absprechen.",
  ].join("\n");
}

export function whatsappUrl(order: OrderSummary | null) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText(order))}`;
}

export function mailUrl(order: OrderSummary | null) {
  const subject = order ? "Honigbestellung" : "Frage zum Honig";
  const text = order ? `${messageText(order)}\n\nViele Grüße\n` : messageText(null);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replaceAll("\n", "\r\n"))}`;
}
