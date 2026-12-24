import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Comic } from "@/components/Comic";

export const metadata: Metadata = {
  title: "Über mich",
  description: "Thomas Kustermann imkert seit über 40 Jahren. Seine Bienen stehen rund um Kirchheim unter Teck.",
};

const steps = [
  { when: "Jugend", title: "Die ersten Bienen", text: "Erst ist es ein Hobby. Dann ist es viel mehr als das.", cells: 1 },
  { when: "Frühe 1980er Jahre", title: "Studium in Hohenheim", text: "Ich studiere Landwirtschaft. Mein Schwerpunkt: Bienen, was sonst.", cells: 2 },
  { when: "Danach", title: "Mit den Bienen um die Welt", text: "Als Experte für Imkerei arbeite ich in Lateinamerika, Asien, Afrika und mehreren Ländern Europas.", cells: 3 },
  { when: "Seit 2008", title: "Zurück in der Heimat", text: "Daheim blüht es auch. Ich fange an der Landesanstalt für Bienenkunde an.", cells: 4 },
  { when: "Heute", title: "Fachberater für Imkerei", text: "Tagsüber berate ich Imkerinnen und Imker beim Regierungspräsidium Stuttgart. Daheim warten meine eigenen Völker.", cells: 4 },
];

const places = ["Kirchheim unter Teck", "Albhochfläche", "Schwäbischer Wald", "Schwarzwald", "Pfalz"];

export default function UeberMichPage() {
  return (
    <main>
      <section className="grid md:min-h-[calc(100svh-4rem)] md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 pb-12 pt-12 sm:px-12">
          <h1 className="h-page">Ein Leben mit Bienen</h1>
          <p className="mt-6 lead max-w-lg">
            Die Bienen haben mich schon als Jugendlichen gepackt. Das ist über 40 Jahre her, und losgelassen haben sie mich bis
            heute nicht. Meine „Apis mellifera-Passion“ nenne ich das gern.
          </p>
          <p className="lead mt-4 max-w-lg">
            Was bei mir ins Glas kommt, haben meine eigenen Bienen gesammelt. Dafür stehe ich mit meinem Namen.
          </p>
          <p className="title mt-6 text-3xl italic">Thomas Kustermann</p>
        </div>
        <div className="relative mx-4 aspect-[4/5] overflow-hidden rounded-2xl md:m-6 md:aspect-auto">
          <Image src="/imker-wabe.jpg" alt="Imker hält einen Wabenrahmen voller Bienen" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[60%_50%]" />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <Comic name="imker" className="mx-auto h-72 w-auto sm:h-96" />
          <h2 className="h-section mt-8 text-center">Mein Weg</h2>
          <ol className="mt-10">
            {steps.map((step, index) => (
              <li key={step.title} className="relative grid grid-cols-[3.5rem_1fr] pb-9 last:pb-0">
                {index < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[1.1rem] top-4 w-0 border-l dash" />}
                <Cells count={step.cells} />
                <div>
                  <p className="font-bold">{step.when}</p>
                  <h3 className="h-sub mt-1">{step.title}</h3>
                  <p className="mt-2 leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t dash bg-sage px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="h-section">Meine Bienen fliegen hier</h2>
          <p className="lead mt-5">
            Jede Landschaft schmeckt anders. Darum bleiben meine Bienen nicht immer daheim: Wenn die Jahreszeit passt, geht
            es auch in den Schwarzwald oder in die Pfalz.
          </p>
          <ul className="mt-8 divide-y divide-dashed divide-ink border-y dash">
            {places.map((place) => (
              <li key={place} className="h-sub py-3">
                {place}
              </li>
            ))}
          </ul>
          <Link href="/#shop" className="pill mt-8 w-[calc(100%-4px)] sm:w-auto">
            Honig aussuchen
          </Link>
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
        <path key={`${x}-${y}`} d={`M${x} ${y - 9}l8 4.6v9l-8 4.6l-8-4.6v-9z`} fill="#F6B93B" stroke="#2B1C10" strokeWidth="1.4" />
      ))}
    </svg>
  );
}
