import Image from "next/image";
import Link from "next/link";
import { Comic, type ComicName } from "@/components/Comic";
import { HoneyYear } from "@/components/HoneyYear";
import { icons } from "@/components/icons";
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
        <div className="relative mx-auto w-full max-w-[83rem] px-4 pb-10 sm:px-6 sm:pb-16">
          <h1 className="title max-w-3xl text-[3.7rem] max-[359px]:text-[3.2rem] sm:text-[7rem]">Honig rund um die Teck.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed sm:text-xl">
            Seit über 40 Jahren halte ich Bienen. Ihren Honig bekommst du direkt bei mir in Kirchheim.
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

const steps: { title: string; text: string; figure: ComicName; tile: string; ways?: { icon: string; label: string }[] }[] = [
  {
    title: "Aussuchen",
    text: "Leg in den Warenkorb, was dir schmeckt.",
    figure: "korb",
    tile: "bg-butter",
  },
  {
    title: "Bestellen",
    text: "Schick mir deine Auswahl. Der Text dafür ist schon fertig.",
    figure: "handy",
    tile: "bg-honey",
    ways: [
      { icon: icons.whatsapp, label: "WhatsApp" },
      { icon: icons.mail, label: "E-Mail" },
      { icon: icons.phone, label: "Anruf" },
    ],
  },
  {
    title: "Absprechen",
    text: "Ich melde mich bei dir. Dann machen wir aus, wie der Honig zu dir kommt.",
    figure: "handschlag",
    tile: "bg-sage",
    ways: [
      { icon: icons.home, label: "Abholen" },
      { icon: icons.parcel, label: "Zuschicken" },
    ],
  },
];

function Ordering() {
  return (
    <section aria-labelledby="bestellen-titel" className="border-t dash px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="bestellen-titel" className="h-section">
          So bestellst du
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="step relative grid grid-cols-[8.5rem_1fr] gap-4 max-[359px]:grid-cols-[7rem_1fr] sm:grid-cols-[14rem_1fr] sm:gap-6 md:flex md:flex-col md:gap-5">
              <div className={`relative flex h-40 items-center justify-center rounded-2xl p-3 sm:h-52 sm:p-5 lg:h-64 ${step.tile}`}>
                <Comic name={step.figure} className="h-full w-full object-contain" />
                <span aria-hidden="true" className="absolute -left-1.5 -top-2.5 flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink bg-card text-lg font-bold">
                  {index + 1}
                </span>
              </div>
              <div>
                <h3 className="h-sub">{step.title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed">{step.text}</p>
                {step.ways && (
                  <ul className="mt-3 flex flex-col gap-x-5 gap-y-2 text-sm font-bold sm:flex-row md:flex-col lg:flex-row">
                    {step.ways.map((way) => (
                      <li key={way.label} className="flex items-center gap-2">
                        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                          <path d={way.icon} />
                        </svg>
                        {way.label}
                      </li>
                    ))}
                  </ul>
                )}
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
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-16">
        <Comic name="imker" className="mx-auto h-64 w-auto sm:h-[26rem]" />
        <div>
          <h2 id="gruss-titel" className="h-section">
            Grüß Gott, ich bin Thomas.
          </h2>
          <p className="h-sub mt-4">Imker aus Leidenschaft. Bienenexperte von Beruf.</p>
          <p className="lead mt-6">
            Seit über 40 Jahren begleiten mich die Bienen durchs Leben. Was als Hobby begann, wurde mein Beruf
            und führte mich als Imkereiexperte um die ganze Welt.
          </p>
          <p className="lead mt-3">
            Heute arbeite ich wieder in meiner Heimat und halte hier meine eigenen Bienenvölker. Was ich unterwegs gelernt
            habe, kommt ihnen zugute.
          </p>
          <p className="lead mt-3">
            In jedem Glas kommen Natur, Jahreszeit und jahrzehntelange Erfahrung zusammen.
          </p>
          <p className="lead mt-3">
            Was bei mir ins Glas kommt, stammt von meinen eigenen Bienen. Dafür stehe ich mit meinem Namen.
          </p>
          <p className="signature mt-7">Thomas Kustermann</p>
          <Link href="/ueber-mich" className="pill pill-plain mt-7">
            Mehr über mich
          </Link>
        </div>
      </div>
    </section>
  );
}
