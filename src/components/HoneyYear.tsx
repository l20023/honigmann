"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useCart } from "@/components/Cart";
import { Comic, type ComicName } from "@/components/Comic";
import { ProductArt } from "@/components/ProductArt";
import { YearSlider } from "@/components/YearSlider";
import { formatPrice } from "@/data/order";
import { productById, type Product } from "@/data/products";

type Stop = {
  /** Beschriftung am Regler, mit weichem Trennstrich für schmale Handys */
  label: string;
  season: string;
  scene: ComicName;
  product: Product;
  /** Farbe der ganzen Fläche */
  tile: string;
  text: string;
  /** Führt von der Startseite zum passenden Kapitel im Honigwissen */
  question: { text: string; href: string };
  /** Ausführlichere Erklärung, nur im Honigwissen */
  why: string;
};

function stop(id: string, data: Omit<Stop, "product" | "tile"> & { tile?: string }): Stop {
  const product = productById(id)!;
  return { tile: product.look.tile, ...data, product };
}

// Jahreszeiten nach der Bayerischen Landesanstalt (LWG): Frühsommer ist Juni, Juli heißt hier Hochsommer (dort Sommer), Spätsommer ab August.
// Die Waldtracht mit Fichte und Weißtanne geht dort von Mitte Juni bis Anfang August.
const stops: Stop[] = [
  stop("fruehjahr", {
    label: "Frühling",
    season: "Frühling",
    scene: "blueten",
    text: "Obstbäume und Löwenzahn blühen. Nach dem langen Winter haben es die Bienen eilig.",
    question: { text: "Warum wird er fest?", href: "/honigwissen#konsistenz" },
    why: "Der helle Nektar der ersten Blüten ergibt einen hellen, milden Honig. Er wird mit der Zeit oft fest.",
  }),
  stop("sommer", {
    label: "Früh\u00adsommer",
    season: "Frühsommer",
    scene: "wiese",
    text: "Erst blühen Klee und Brombeere, dann kommt die Linde. Im Glas wird es voller und würziger.",
    question: { text: "Wie koche ich mit Honig?", href: "/honigwissen#kueche" },
    why: "Jetzt kommen viele Blüten zusammen. Welche gerade überwiegt, ändert sich von Jahr zu Jahr, und damit auch Farbe und Geschmack.",
  }),
  stop("wald", {
    label: "Hoch\u00adsommer",
    season: "Hochsommer im Wald",
    scene: "baum",
    text: "Jetzt ist der Wald dran. Statt Nektar holen die Bienen süßen Honigtau von Blättern und Nadeln.",
    question: { text: "Warum ist er so dunkel?", href: "/honigwissen#farbe" },
    why: "Honigtau stammt nicht aus Blüten. Kleine Läuse saugen Pflanzensaft und scheiden einen Teil des Zuckers wieder aus.",
  }),
  stop("tanne", {
    label: "Spät\u00adsommer",
    season: "Spätsommer unter Tannen",
    scene: "tanne",
    text: "Bis Anfang August kann auch die Tanne Honigtau liefern. In manchen Jahren tut sie es, in manchen nicht.",
    question: { text: "Warum bleibt er flüssig?", href: "/honigwissen#konsistenz" },
    why: "Tannenhonig enthält deutlich mehr Fruchtzucker als Traubenzucker. Deshalb kann er lange flüssig bleiben.",
  }),
  stop("met", {
    label: "Winter",
    season: "Winter",
    scene: "winter",
    tile: "#EFE3CF",
    text: "Die Bienen rücken zusammen und leben vom Vorrat. Wir machen es genauso, mit einem Glas Met.",
    question: { text: "Wie lagere ich Honig?", href: "/honigwissen#lagern" },
    why: "Die Bienen halten sich als dichte Traube warm. Ihr Brennstoff ist der Honig, den sie im Sommer eingelagert haben.",
  }),
];

/**
 * Regler durch das Bienenjahr. Verbindet Saison, Farbe und Honig.
 * Auf der Startseite kurz mit Link ins Honigwissen, dort selbst mit Erklärung ("detailed").
 */
export function HoneyYear({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = useState(0);
  const { addToCart } = useCart();
  const { product, season, question, tile } = stops[active];
  const pair = productById(product.pair);

  const layer = (index: number) =>
    index === active
      ? "opacity-100"
      : `invisible opacity-0 ${index < active ? "-translate-x-8" : "translate-x-8"}`;

  return (
    <section id="honigjahr" aria-labelledby="honigjahr-titel" style={{ backgroundColor: tile, "--marker": tile === "#F6B93B" ? "#FFF8EC" : "#F6B93B" } as CSSProperties} className="fade-color border-y dash px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="section-head">
          <h2 id="honigjahr-titel" className="h-section">
            <span className="marker">Ein Jahr im Glas</span>
          </h2>
          <div className="lead space-y-3">
            <p>
              Im Frühling sammeln die Bienen den ersten Blütennektar, im Spätsommer aromatischen Honigtau. Darum schmeckt
              der Honig im Lauf des Jahres immer wieder anders.
            </p>
            <p>
              Schieb die Biene durch die Jahreszeiten und schau, welcher Honig wann entsteht.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <YearSlider
            labels={stops.map((item) => item.label)}
            active={active}
            onSelect={setActive}
            label="Honigjahr vom Frühling bis zum Winter"
            valueText={`${season}: ${product.name}`}
          />
        </div>

        <div className="mt-5 grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="grid h-56 grid-cols-[56fr_44fr] items-end overflow-hidden sm:h-[19rem] lg:h-80" aria-hidden="true">
            {stops.map((item, index) => (
              <Comic
                key={item.scene}
                name={item.scene}
                className={`fade col-start-1 row-start-1 h-56 w-full object-contain object-bottom sm:h-[19rem] lg:h-80 ${layer(index)}`}
              />
            ))}
            {stops.map((item, index) => (
              <ProductArt
                key={item.product.id}
                look={item.product.look}
                className={`fade col-start-2 row-start-1 mx-auto h-44 w-auto max-[359px]:h-40 sm:h-60 md:h-44 lg:h-60 xl:h-64 ${layer(index)}`}
              />
            ))}
          </div>
          <div className="rounded-2xl border-[1.5px] border-ink bg-card p-5 sm:p-6">
            {/* Alle Texte liegen übereinander, damit die Karte beim Wechsel nicht springt. */}
            <div className="grid overflow-hidden">
              {stops.map((item, index) => (
                <StopText key={item.label} stop={item} detailed={detailed} hidden={index !== active} className={`fade col-start-1 row-start-1 ${layer(index)}`} />
              ))}
            </div>
            <button type="button" onClick={() => addToCart(product.id, 1)} className="pill mt-6 !min-h-14 w-[calc(100%-4px)] whitespace-nowrap !px-6 max-[359px]:!px-4 max-[359px]:text-sm md:!px-4 md:text-sm lg:!px-6 lg:text-base">
              <span className="flex w-full items-center justify-between gap-2">
                <span>In den Warenkorb</span> <span>{product.cents !== null && formatPrice(product)}</span>
              </span>
            </button>
            {pair && (
              <p className="mt-6">
                Auch gut dazu:{" "}
                <Link href={`/produkt/${pair.id}`} className="textlink inline-block py-1.5 font-bold">
                  {pair.name}
                </Link>
              </p>
            )}
            {!detailed && (
              <p className="mt-1">
                <Link href={question.href} className="textlink inline-block py-2.5 font-bold">
                  {question.text}
                </Link>
              </p>
            )}
          </div>
        </div>

        {!detailed && (
          <p className="mt-10">
            <Link href="/honigwissen" className="pill pill-plain">
              Lern mehr über Honig
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

function StopText({ stop: { season, product, text, why }, detailed, hidden, className }: { stop: Stop; detailed: boolean; hidden: boolean; className: string }) {
  const facts = [
    ["Farbe", product.color],
    ["Geschmack", product.tag],
    ["Passt zu", product.goesWith],
  ].filter(([, fact]) => fact);

  return (
    <div aria-hidden={hidden} className={className}>
      <p className="text-sm font-bold">{season}</p>
      <h3 className="h-sub mt-1">{product.name}</h3>
      <p className="mt-3 leading-relaxed">{text}</p>
      {detailed && <p className="mt-3 leading-relaxed">{why}</p>}
      <dl className="mt-4 border-t dash">
        {facts.map(([label, fact]) => (
          <div key={label} className="grid grid-cols-[6.75rem_1fr] gap-2 border-b dash py-2.5">
            <dt className="font-bold">{label}</dt>
            <dd>{fact}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
