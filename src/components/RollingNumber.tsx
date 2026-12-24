"use client";

import { useState } from "react";

type Props = {
  /** Bestimmt die Richtung: Wird der Wert größer, rollen die Ziffern nach oben, sonst nach unten. */
  value: number;
  /** Anzeige, falls sie vom Wert abweicht, zum Beispiel „7,50 €“ */
  text?: string;
};

/** Zahl, bei der nur die Stellen rollen, die sich wirklich ändern. */
export function RollingNumber({ value, text = String(value) }: Props) {
  const [last, setLast] = useState({ value, up: true, changed: false });
  if (value !== last.value) setLast({ value, up: value > last.value, changed: true });
  const characters = [...text];

  return (
    <span className="relative inline-block whitespace-pre">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map((character, index) => (
          // Von rechts gezählt, damit Komma und Euro beim Sprung auf eine Stelle mehr stehen bleiben.
          <Character key={characters.length - index} character={character} up={last.up} isNew={last.changed} />
        ))}
      </span>
    </span>
  );
}

function Character({ character, up, isNew }: { character: string; up: boolean; isNew: boolean }) {
  // Die Richtung wird je Wechsel festgehalten. Sonst würden ruhende Stellen beim Richtungswechsel mitrollen.
  const [state, setState] = useState({ character, old: "", turn: isNew ? 1 : 0, up });
  if (character !== state.character) setState({ character, old: state.character, turn: state.turn + 1, up });

  return (
    <span className="roll" data-up={state.up}>
      <span key={state.turn} className={state.turn > 0 ? "roll-in" : undefined}>
        {state.character}
      </span>
      {state.old && (
        <span key={`old-${state.turn}`} className="roll-out">
          {state.old}
        </span>
      )}
    </span>
  );
}
