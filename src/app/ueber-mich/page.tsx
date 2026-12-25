import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Comic } from "@/components/Comic";

export const metadata: Metadata = {
  title: "Über Thomas Kustermann, Imker in Kirchheim unter Teck",
  description: "Thomas Kustermann ist Imker und Bienenexperte seit über 40 Jahren. Seine Imkerei steht in Kirchheim unter Teck, am Fuß der Schwäbischen Alb.",
};

const stations = [
  { when: "Jugend", title: "Die ersten Bienen", cells: 1 },
  { when: "Frühe 1980er Jahre", title: "Studium in Hohenheim", cells: 2 },
  { when: "Danach", title: "Mit den Bienen um die Welt", cells: 3 },
  { when: "Seit 2008", title: "Zurück in der Heimat", cells: 4 },
  { when: "Heute", title: "Fachberater für Imkerei", cells: 4 },
];

const places = ["Kirchheim unter Teck", "Schwäbische Alb", "Schwäbischer Wald", "Schwarzwald", "Pfalz"];

export default function UeberMichPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-[83rem] md:min-h-[min(calc(100svh-4rem),52rem)] md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 pb-12 pt-12 sm:px-6">
          <h1 className="h-page md:!text-[3.4rem] lg:!text-[4.5rem]">Eine Leidenschaft, die ein Leben prägt.</h1>
          <p className="lead mt-6 max-w-lg">
            Manche Leidenschaften entdeckt man früh, und sie lassen einen nie wieder los. Bei mir waren es die Bienen.
          </p>
          <p className="lead mt-4 max-w-lg">
            Schon als Jugendlicher faszinierte mich das Leben im Bienenstock: wie ein Volk
            zusammenarbeitet, wie eng es mit der Natur verbunden ist und wie am Ende Honig entsteht.
          </p>
        </div>
        <div className="relative mx-4 aspect-[4/5] overflow-hidden rounded-2xl md:m-6 md:aspect-auto">
          <Image src="/imker-wabe.jpg" alt="Imker hält einen Wabenrahmen voller Bienen" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[60%_50%]" />
        </div>
      </section>

      <section aria-labelledby="weg-titel" className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 id="weg-titel" className="h-section">
            Mein Weg
          </h2>
          <div className="mt-6 grid gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
            <div className="lead space-y-4">
              <p>
                Aus dieser Begeisterung wurde mein Beruf. Ich studierte Landwirtschaft in Hohenheim mit
                dem Schwerpunkt Bienen und arbeitete danach als Imkereiexperte in Lateinamerika, Asien, Afrika und mehreren Ländern
                Europas.
              </p>
              <p>
                Dort habe ich gesehen, wie vielfältig die Welt der Bienen ist. Das hat meinen Blick auf die Imkerei geprägt.
              </p>
              <p>
                2008 kehrte ich beruflich in meine Heimat zurück und fing an der Landesanstalt für Bienenkunde an.
                Heute berate ich als Fachberater für Imkerei beim Regierungspräsidium Stuttgart andere Imkerinnen und Imker.
              </p>
              <p>
                Am meisten begeistern mich aber bis heute meine eigenen Bienenvölker.
              </p>
              <p>
                Mit meiner Imkerei in Kirchheim unter Teck möchte ich diese Leidenschaft teilen, Glas für Glas.
              </p>
              <p>
                Für guten Honig muss man die Bienen und ihre Natur verstehen, lange bevor geerntet wird.
              </p>
              <p className="signature !mt-7">Thomas Kustermann</p>
            </div>
            <div>
              <Comic name="imker" className="mx-auto h-64 w-auto sm:h-72" />
              <ol className="mx-auto mt-8 max-w-sm">
                {stations.map((station, index) => (
                  <li key={station.title} className="relative grid grid-cols-[3.5rem_1fr] pb-6 last:pb-0">
                    {index < stations.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[1.1rem] top-4 w-0 border-l dash" />}
                    <Cells count={station.cells} />
                    <div>
                      <p className="text-sm font-bold">{station.when}</p>
                      <h3 className="h-item mt-1">{station.title}</h3>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t dash bg-sage px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="h-section">Meine Bienen fliegen hier</h2>
            <p className="lead mt-5 max-w-lg">
              Jede Landschaft schmeckt anders. Darum bleiben meine Bienen nicht immer daheim: Wenn die Jahreszeit passt, geht
              es auch in den Schwarzwald oder in die Pfalz.
            </p>
            <Link href="/#shop" className="pill mt-8 w-[calc(100%-4px)] sm:w-auto">
              Honig aussuchen
            </Link>
          </div>
          <ul className="self-start divide-y divide-dashed divide-ink border-y dash">
            {places.map((place) => (
              <li key={place} className="h-sub py-3">
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

const cellPositions = [
  [10, 9],
  [27.3, 9],
  [18.7, 24],
  [36, 24],
];

function Cells({ count }: { count: number }) {
  return (
    <svg viewBox="0 0 46 35" className="relative h-9 w-12" aria-hidden="true">
      {cellPositions.slice(0, count).map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 9}l8 4.6v9l-8 4.6l-8-4.6v-9z`} className="fill-honey" stroke="#2B1C10" strokeWidth="1.4" />
      ))}
    </svg>
  );
}
