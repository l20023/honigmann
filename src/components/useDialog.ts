import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from "react";

/**
 * Öffnet und schließt ein natives <dialog> mit Bewegung in beide Richtungen.
 * Sichtbar ist es, solange data-open gesetzt ist. Den Übergang beschreibt globals.css.
 */
export function useDialog(isOpen: boolean, close: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      // Startposition berechnen lassen, sonst springt das Fenster ohne Übergang ins Bild.
      dialog.getBoundingClientRect();
      dialog.dataset.open = "";
      return;
    }
    if (!dialog.open) return;
    delete dialog.dataset.open;
    let reopened = false;
    Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished)).then(() => {
      if (!reopened) dialog.close();
    });
    return () => {
      reopened = true;
    };
  }, [isOpen]);

  return {
    ref,
    onCancel: (event: SyntheticEvent) => {
      event.preventDefault();
      close();
    },
    onClose: () => {
      delete ref.current?.dataset.open;
      close();
    },
    onClick: (event: MouseEvent) => {
      if (event.target === event.currentTarget) close();
    },
  };
}
