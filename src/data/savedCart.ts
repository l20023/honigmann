import { maxQuantity, type Quantities } from "@/data/order";
import { productById } from "@/data/products";

export const cartKey = "warenkorb";

// Steht so auch im Datenschutz.
const maxAge = 30 * 24 * 60 * 60 * 1000;

/** Liest den gemerkten Warenkorb. Unbekannte Produkte, falsche Mengen und zu alte Stände fallen weg. */
export function loadCart(): Quantities {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) ?? "null");
    if (!saved) return {};
    if (!(Date.now() - saved.savedAt < maxAge)) {
      localStorage.removeItem(cartKey);
      return {};
    }
    return Object.fromEntries(
      Object.entries(saved.quantities as Quantities).filter(
        ([id, quantity]) => productById(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity,
      ),
    );
  } catch {
    // Speicher gesperrt oder Inhalt unlesbar: Dann beginnt der Warenkorb leer.
    return {};
  }
}

export function saveCart(quantities: Quantities) {
  try {
    const filled = Object.entries(quantities).filter(([, quantity]) => quantity > 0);
    if (filled.length === 0) localStorage.removeItem(cartKey);
    else localStorage.setItem(cartKey, JSON.stringify({ savedAt: Date.now(), quantities: Object.fromEntries(filled) }));
  } catch {
    // Ohne Speicher bleibt der Warenkorb bis zum Neuladen bestehen.
  }
}
