import { RollingNumber } from "@/components/RollingNumber";
import { maxQuantity } from "@/data/order";

const buttonClass =
  "flex h-12 w-12 items-center justify-center text-xl text-ink transition-colors hover:bg-butter active:bg-honey aria-disabled:active:bg-transparent aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

export function QuantityStepper({
  name,
  quantity,
  onChange,
}: {
  name: string;
  quantity: number;
  onChange: (quantity: number) => void;
}) {
  // aria-disabled statt disabled, damit der Tastaturfokus beim Erreichen der Grenze nicht verloren geht.
  return (
    <div
      role="group"
      aria-label={`Anzahl ${name}`}
      className="inline-flex shrink-0 items-center overflow-hidden rounded-full border-[1.5px] border-ink bg-card"
    >
      <button
        type="button"
        aria-label={`${name}: eins weniger`}
        aria-disabled={quantity === 1}
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className={buttonClass}
      >
        <span aria-hidden="true">−</span>
      </button>
      <span aria-live="polite" className="w-7 text-center font-semibold tabular-nums">
        <RollingNumber value={quantity} />
      </span>
      <button
        type="button"
        aria-label={`${name}: eins mehr`}
        aria-disabled={quantity === maxQuantity}
        onClick={() => onChange(Math.min(maxQuantity, quantity + 1))}
        className={buttonClass}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
