import Image from "next/image";
import Link from "next/link";
import { Comic } from "@/components/Comic";
import { HoneyYear } from "@/components/HoneyYear";
import { Shop } from "@/components/Shop";

export default function Home() {
  return (
    <main>
      <section className="relative flex h-[calc(100svh-4rem)] max-h-[56rem] min-h-[30rem] items-end overflow-hidden bg-ink text-ivory">
        {/*
          Titelbild: Sonnenuntergang und Nebel über der Schwäbischen Alb
          Autor: Hans (https://pixabay.com/de/users/hans-2/)
          Quelle: https://pixabay.com/de/photos/sonnenuntergang-schwäbische-alb-4845323/
          Lizenz: Pixabay-Inhaltslizenz, kommerziell nutzbar, Namensnennung nicht nötig
          (https://pixabay.com/de/service/license-summary/, geprüft am 24.12.2026)
          Nicht einzeln verkaufen und nicht als Teil eines Logos oder einer Marke verwenden.
        */}
        <Image
          src="/burg-teck-4k.jpg"
          alt="Blick über das neblige Albvorland mit der Limburg und der Burg Teck"
          fill
          priority
          decoding="sync"
          sizes="(max-width: 767px) 150vh, 100vw"
          className="object-cover object-[52%_50%] md:object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-[90rem] px-4 pb-10 sm:px-6 sm:pb-16">
          <h1 className="title max-w-xl text-[4rem] sm:text-8xl">Honig rund um die Teck.</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed sm:text-xl">
            Die Bienen schaffen, ich schau nach ihnen. Den Honig bekommst du direkt von mir aus Kirchheim.
          </p>
          <Link href="#shop" className="pill mt-7 w-[calc(100%-4px)] sm:w-auto sm:min-w-72">
            Honig aussuchen
          </Link>
        </div>
      </section>

      <Shop />
      <HoneyYear />
      <Greeting />
      <Ordering />
    </main>
  );
}

const steps = [
  { title: "Aussuchen", text: "Leg in den Warenkorb, was dir schmeckt." },
  { title: "Bestellen", text: "Schick mir deine Auswahl per WhatsApp oder E-Mail, der Text ist schon fertig. Oder ruf einfach an." },
  { title: "Absprechen", text: "Ich melde mich bei dir. Dann machen wir aus, ob du den Honig abholst oder ich ihn schicke." },
];

function Ordering() {
  return (
    <section aria-labelledby="bestellen-titel" className="border-t dash px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="bestellen-titel" className="h-section text-center">
          So bestellst du
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[3.75rem_1fr] md:block md:text-center">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink bg-honey font-bold md:mx-auto">
                {index + 1}
              </span>
              <div>
                <h3 className="h-sub md:mt-4">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed max-md:mx-0">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Greeting() {
  return (
    <section aria-labelledby="gruss-titel" className="border-t dash px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-16">
        <Comic name="imker" className="mx-auto h-64 w-auto sm:h-[26rem]" />
        <div>
          <h2 id="gruss-titel" className="h-section">
            Grüß Gott, ich bin Thomas.
          </h2>
          <p className="lead mt-5">
            Seit über 40 Jahren lassen mich die Bienen nicht mehr los. Meine Völker sammeln rund um Kirchheim unter
            Teck, auf der Albhochfläche und im Schwäbischen Wald. Wenn die Jahreszeit passt, geht es auch in den
            Schwarzwald oder in die Pfalz.
          </p>
          <p className="lead mt-3">
            Was bei mir ins Glas kommt, haben meine eigenen Bienen gesammelt. Dafür stehe ich mit meinem Namen.
          </p>
          <Link href="/ueber-mich" className="pill pill-plain mt-7">
            Mehr über mich
          </Link>
        </div>
      </div>
    </section>
  );
}
