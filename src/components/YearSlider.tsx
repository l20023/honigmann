"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  labels: string[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
  valueText: string;
};

/**
 * Regler mit festen Stationen. Ein Klick setzt nur das Ziel, die Biene gleitet per CSS dorthin.
 * So kann kein Loslassen und kein weiterer Klick die Bewegung abbrechen.
 */
export function YearSlider({ labels, active, onSelect, label, valueText }: Props) {
  const last = labels.length - 1;
  // Stelle der Biene beim Ziehen, sonst null
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef<{ x: number; moved: boolean } | null>(null);

  /** Jede Station sitzt in der Mitte ihrer Spalte. */
  function positionOf(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const position = ((event.clientX - box.left) / box.width) * labels.length - 0.5;
    return Math.min(last, Math.max(0, position));
  }

  function handleDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, moved: false };
    // Beim Finger erst beim Loslassen, denn es könnte auch Scrollen sein.
    if (event.pointerType === "mouse") onSelect(Math.round(positionOf(event)));
  }

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (!start.current) return;
    if (!start.current.moved && Math.abs(event.clientX - start.current.x) < 8) return;
    start.current.moved = true;
    const position = positionOf(event);
    setDrag(position);
    onSelect(Math.round(position));
  }

  function handleUp(event: PointerEvent<HTMLElement>) {
    if (!start.current) return;
    start.current = null;
    setDrag(null);
    onSelect(Math.round(positionOf(event)));
  }

  function handleCancel() {
    start.current = null;
    setDrag(null);
  }

  function handleKey(event: KeyboardEvent) {
    const target = {
      ArrowRight: active + 1,
      ArrowUp: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSelect(Math.min(last, Math.max(0, target)));
  }

  return (
    <div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={valueText}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
        onKeyDown={handleKey}
        className="year-slider"
      >
        <span className="year-track" />
        <span
          className="year-lane"
          data-dragging={drag !== null}
          style={{ transform: `translateX(${((drag ?? active) / last) * 100}%)` }}
        >
          <span className="year-bee" />
        </span>
      </div>
      <div className="grid grid-cols-5 text-[0.8rem] max-[359px]:text-xs sm:text-base">
        {labels.map((text, index) => (
          <button
            key={text}
            type="button"
            aria-pressed={index === active}
            onClick={() => onSelect(index)}
            className={`flex min-h-11 items-start justify-center px-1.5 pb-2 pt-2.5 leading-tight touch-manipulation max-[359px]:px-0 ${index === active ? "font-bold underline underline-offset-4" : ""}`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
