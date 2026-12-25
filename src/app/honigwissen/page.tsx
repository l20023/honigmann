import type { Metadata } from "next";
import Link from "next/link";
import { Comic } from "@/components/Comic";
import { HoneyYear } from "@/components/HoneyYear";
import { ProductVisual } from "@/components/ProductVisual";
import { TopicMarker } from "@/components/TopicMarker";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Honigwissen vom Imker",
  description:
    "Warum kristallisiert Honig? Wie wird er wieder flüssig, und wie lagert man ihn richtig? Imker Thomas Kustermann antwortet aus über 40 Jahren Erfahrung.",
};

const topics = [
  { id: "honigjahr", label: "Ein Jahr im Glas" },
  { id: "farbe", label: "Warum gibt es hellen und dunklen Honig?" },
  { id: "konsistenz", label: "Warum kristallisiert Honig?" },
  { id: "verfluessigen", label: "Wie wird fester Honig wieder flüssig?" },
  { id: "kueche", label: "Kochen und Backen mit Honig" },
  { id: "lagern", label: "Wie lagert man Honig richtig?" },
  { id: "babys", label: "Warum dürfen Babys keinen Honig essen?" },
];

const textures = [
  { title: "Fest", text: "Das ist ganz normal. Der Honig ist nicht verdorben." },
  { title: "Cremig", text: "Beim Festwerden immer wieder gerührt, so bleiben die Kristalle fein." },
  { title: "Flüssig", text: "Wald- und Tannenhonig bleiben es meist lange." },
];

const uses = [
  { title: "Backen", text: "80 ml Honig statt 100 g Zucker." },
  { title: "Tee", text: "Erst süßen, wenn er trinkwarm ist. Zu viel Hitze schadet den Enzymen und dem Aroma." },
  { title: "Käse", text: "Waldhonig passt gut zu Bergkäse." },
];

const dressing = [
  { amount: "3 EL", name: "Öl" },
  { amount: "1 EL", name: "Honigessig", href: "/produkt/honigessig" },
  { amount: "1 TL", name: "Sommerhonig", href: "/produkt/sommer" },
  { amount: "1 TL", name: "Senf" },
  { amount: "etwas", name: "Salz und Pfeffer" },
];

const sources = [
  { label: "Bayerische Landesanstalt (LWG): Trachten im Jahreslauf", href: "https://www.lwg.bayern.de/mam/cms06/bienen/dateien/bl%C3%BCtentrachten_im_jahreslauf.pdf" },
  { label: "Bayerische Landesanstalt (LWG): Das Bienenjahr", href: "https://www.lwg.bayern.de/mam/cms06/bienen/dateien/das_bienenjahr-2022.pdf" },
  { label: "Deutscher Imkerbund: Honig", href: "https://deutscherimkerbund.de/honig/" },
  { label: "Bayerische Landesanstalt (LWG): Honig in der Küche", href: "https://www.lwg.bayern.de/mam/cms06/bienen/dateien/honigverwendung_in_der_kueche.pdf" },
  { label: "Verbraucherzentrale: Backzutaten ersetzen", href: "https://www.verbraucherzentrale.de/wissen/lebensmittel/lebensmittelproduktion/eier-mehl-zucker-butter-backzutaten-einfach-ersetzen-12366" },
  { label: "LAVES Institut für Bienenkunde: Kristallisation", href: "https://www.laves.niedersachsen.de/download/41274/Honig-Kristallisation.pdf" },
  { label: "Deutscher Imkerbund: Lehrermagazin", href: "https://deutscherimkerbund.de/userfiles/downloads/fuer_kinder/Lehrermagazin_lebens.mittel.punkt.PDF" },
  { label: "Bundesinstitut für Risikobewertung: Botulismus", href: "https://www.bfr.bund.de/fragen-und-antworten/thema/selten-aber-vermeidbar-fragen-und-antworten-zum-botulismus" },
];

const comparison = [
  { id: "fruehjahr", title: "Hell", text: "aus Blütennektar" },
  { id: "wald", title: "Dunkel", text: "vor allem aus Honigtau" },
].map((item) => ({ ...item, product: products.find((product) => product.id === item.id)! }));

const heading = "h-section";
const inner = "mx-auto max-w-[83rem] px-4 py-14 sm:px-6 sm:py-24";

export default function HonigwissenPage() {
  return (
    <main>
      <TopicMarker />
      <div className={inner}>
        <h1 className="h-page">Die faszinierende Welt des Honigs</h1>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2 md:gap-14">
          <div className="lead space-y-4">
            <p>
              Warum wird Honig fest? Was unterscheidet Blütenhonig von Waldhonig? Und wie bewahrt man Honig am besten auf?
            </p>
            <p>
              Hier gebe ich weiter, was ich in über 40 Jahren als Imker und Bienenexperte gelernt habe: über die Bienen, wie
              Honig entsteht und wie man richtig mit ihm umgeht.
            </p>
          </div>
          <aside aria-label="Wer hier schreibt" className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-2xl border-[1.5px] border-ink bg-card p-5 sm:gap-6">
            <Comic name="imker" className="h-32 w-auto sm:h-44" />
            <div>
              <p className="h-sub">Thomas Kustermann</p>
              <ul className="mt-3 space-y-1.5 text-sm leading-snug sm:text-base sm:leading-snug">
                <li>Fachberater für Imkerei</li>
                <li>Studium in Hohenheim, Schwerpunkt Bienen</li>
                <li>Imkereiexperte auf vier Kontinenten</li>
              </ul>
              <Link href="/ueber-mich" className="textlink mt-2 inline-block py-1.5 font-bold">
                Mehr über mich
              </Link>
            </div>
          </aside>
        </div>
        <nav aria-label="Themen" className="mt-10">
          <ul className="grid border-t dash md:grid-cols-2 md:gap-x-14">
            {topics.map((topic) => (
              <li key={topic.id} className="border-b dash">
                <a href={`#${topic.id}`} className="flex min-h-12 items-center justify-between gap-3 py-2.5 font-bold leading-snug decoration-2 underline-offset-4 hover:underline active:bg-honey">
                  {topic.label}
                  <span aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <HoneyYear detailed />

      <section id="farbe">
        <h2 className={`${heading} mx-auto max-w-[83rem] px-4 pt-14 sm:px-6 sm:pt-24`}>
          <span className="marker">Warum gibt es hellen und dunklen Honig?</span>
        </h2>
        <p className="lead mx-auto mt-5 max-w-[83rem] px-4 pb-8 sm:px-6">
          <span className="block max-w-2xl">
            Heller Honig kommt meist von Blüten, dunkler oft aus dem Wald. Dort saugen Läuse Pflanzensaft und scheiden
            einen Teil des Zuckers wieder aus. Diesen Honigtau sammeln die Bienen ein.
          </span>
        </p>
        <ul className="grid grid-cols-2">
          {comparison.map(({ id, title, text, product }) => (
            <li key={id} style={{ backgroundColor: product.look.tile }} className="overflow-hidden">
              <div className="hop relative aspect-square sm:aspect-[2/1]">
                <ProductVisual product={product} sizes="50vw" />
              </div>
              <div className="px-4 pb-7 sm:text-center">
                <h3 className="h-sub">{title}</h3>
                <p className="mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="konsistenz" className="border-t dash">
        <div className={inner}>
          <h2 className={heading}>
            <span className="marker">Warum kristallisiert Honig?</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Honig besteht vor allem aus Traubenzucker und Fruchtzucker. Je mehr Traubenzucker, desto schneller wird er
            fest. Blütenhonig braucht dafür oft nur ein paar Wochen.
          </p>
          <Rows items={textures} />
        </div>
      </section>

      <section id="verfluessigen" className="border-y dash bg-butter">
        <div className={inner}>
          <h2 className={heading}>
            <span className="marker">Wie wird fester Honig wieder flüssig?</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Im warmen Wasserbad wird fester Honig langsam wieder flüssig. Heiß darf es nicht werden, das zerstört die Enzyme.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-5 text-center sm:gap-14">
            <div>
              <Comic name="bad" className="hop mx-auto h-40 w-auto object-contain sm:h-72" />
              <h3 className="h-sub mt-5">Wasserbad</h3>
              <p className="mt-2 leading-snug">Ja. Höchstens 40 °C, ab und zu umrühren.</p>
            </div>
            <div>
              <Comic name="mikrowelle" className="hop mx-auto h-40 w-auto object-contain sm:h-72" />
              <h3 className="h-sub mt-5">Mikrowelle</h3>
              <p className="mt-2 leading-snug">Bitte nicht. Das schadet der Qualität stark.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="kueche">
        <div className={inner}>
          <div className="items-center gap-12 md:flex md:flex-row-reverse md:justify-between">
            <Comic name="schuessel" className="hop mb-6 h-40 w-auto md:mb-0 md:h-64" />
            <div>
              <h2 className={heading}>
                <span className="marker">Kochen und Backen mit Honig</span>
              </h2>
              <p className="lead mt-5 max-w-2xl">
                Honig süßt und bringt sein eigenes Aroma mit. Milde Sorten schmeckt man kaum
                heraus, Waldhonig deutlich.
              </p>
            </div>
          </div>
          <Rows items={uses} />
          <div className="mt-10 grid items-center gap-6 rounded-2xl border-[1.5px] border-ink bg-card p-5 sm:p-8 md:grid-cols-[auto_1fr] md:gap-12">
            <Comic name="salat" className="hop mx-auto h-44 w-auto sm:h-64" />
            <div>
              <h3 className="h-sub">Honig-Senf-Dressing</h3>
              <p className="mt-1">Für zwei Portionen Salat</p>
              <ul className="mt-4 border-t dash">
                {dressing.map((item) => (
                  <li key={item.name} className="grid grid-cols-[4.5rem_1fr] gap-3 border-b dash py-2">
                    <span className="font-bold">{item.amount}</span>
                    {item.href ? (
                      <Link href={item.href} className="textlink -my-2 justify-self-start py-2">
                        {item.name}
                      </Link>
                    ) : (
                      <span>{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed">Alles in ein Schraubglas geben, Deckel drauf und kräftig schütteln.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y dash bg-sage">
        <div className={`${inner} grid grid-cols-[1fr_auto] items-center gap-4 sm:gap-8`}>
          <p className="h-section">2&nbsp;Millionen Blüten für ein Glas Honig</p>
          <Comic name="blueten" className="hop h-40 w-auto sm:h-72" />
        </div>
      </section>

      <section id="lagern">
        <div className={`${inner} items-center gap-12 md:flex md:flex-row-reverse md:justify-between`}>
          <Comic name="glas" className="hop mb-6 h-40 w-auto md:mb-0 md:h-64" />
          <div>
            <h2 className={heading}>
              <span className="marker">Wie lagert man Honig richtig?</span>
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Am besten kühl, dunkel, trocken und gut verschlossen. Ein Küchenschrank reicht, in den
              Kühlschrank muss er nicht. Nimm immer einen sauberen, trockenen Löffel.
            </p>
          </div>
        </div>
      </section>

      <section id="babys" className="border-y dash bg-terra">
        <div className={inner}>
          <h2 className={heading}>
            <span className="marker">Warum dürfen Babys keinen Honig essen?</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            <strong>Kein Honig für Babys unter einem Jahr.</strong> Honig kann Sporen von Bakterien enthalten.
            Für größere Kinder und Erwachsene sind sie in der Regel harmlos, für Säuglinge können sie gefährlich werden.
          </p>
        </div>
      </section>

      <details className="mx-auto max-w-[83rem] px-4 py-8 sm:px-6">
        <summary className="cursor-pointer py-3 font-bold">
          Quellen <span aria-hidden="true" className="when-closed">+</span>
          <span aria-hidden="true" className="when-open">−</span>
        </summary>
        <ul className="space-y-3 pt-2">
          {sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="textlink inline-block py-1">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </main>
  );
}

function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="mt-7 border-t dash">
      {items.map((item) => (
        <div key={item.title} className="grid grid-cols-[7rem_1fr] items-baseline gap-3 border-b dash py-4 sm:grid-cols-[14rem_1fr]">
          <dt className="h-sub">{item.title}</dt>
          <dd className="leading-snug sm:text-lg">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
