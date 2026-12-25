import type { ProductLook } from "@/data/products";

const ink = "#2B1C10";
const paper = "#FFF8EC";

/** Gezeichnetes Produkt als Platzhalter, bis es echte Fotos gibt. */
export function ProductArt({ look, className }: { look: ProductLook; className?: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden="true">
      <Shape look={look} />
    </svg>
  );
}

function Figure({ look, x, y, width, height }: { look: ProductLook; x: number; y: number; width: number; height: number }) {
  return <image href={`/comic/${look.figure}.svg`} x={x} y={y} width={width} height={height} />;
}

function Shape({ look }: { look: ProductLook }) {
  switch (look.shape) {
    case "glas":
      return (
        <>
          <rect x="17" y="34" width="126" height="160" rx="22" fill={paper} stroke={ink} strokeWidth="3" />
          <path d="M23 54h114v116a18 18 0 0 1-18 18H41a18 18 0 0 1-18-18z" fill={look.fill} />
          <rect x="28" y="8" width="104" height="29" rx="6" fill={ink} />
          <path d="M42 14v17M57 14v17M72 14v17M88 14v17M103 14v17M118 14v17" stroke={paper} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17 70h126v104H17z" fill={paper} stroke={ink} strokeWidth="3" />
          <text x="80" y="88" textAnchor="middle" fontSize="17.5" fill={ink} className="label-text">„{look.label}“</text>
          <Figure look={look} x={26} y={92} width={108} height={64} />
          <text x="80" y="169" textAnchor="middle" fontSize="13.5" fill={ink} className="font-logo">Kustermann</text>
          <path d="M28 48v14" stroke={paper} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "flasche":
      return (
        <>
          <path d="M66 28h28v26c0 13 26 18 26 40v88a12 12 0 0 1-12 12H52a12 12 0 0 1-12-12V94c0-22 26-27 26-40z" fill={look.fill} stroke={ink} strokeWidth="3" />
          <rect x="61" y="6" width="38" height="26" rx="5" fill={ink} />
          <path d="M40 98h80v80H40z" fill={paper} stroke={ink} strokeWidth="3" />
          <text x="80" y="112" textAnchor="middle" fontSize="12.5" fill={ink} className="label-text">„{look.label}“</text>
          <Figure look={look} x={46} y={115} width={68} height={48} />
          <text x="80" y="173" textAnchor="middle" fontSize="9" fill={ink} className="font-logo">Kustermann</text>
        </>
      );
    case "figur":
      return <Figure look={look} x={10} y={20} width={140} height={160} />;
  }
}
