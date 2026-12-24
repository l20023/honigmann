import type { Metadata } from "next";
import Link from "next/link";
import { Comic } from "@/components/Comic";
import { HoneyYear } from "@/components/HoneyYear";
import { ProductVisual } from "@/components/ProductVisual";
import { TopicMarker } from "@/components/TopicMarker";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Honigwissen",
  description: "Honig wieder flüssig machen, richtig lagern und in der Küche verwenden.",
};

const topics = [
  { id: "honigjahr", label: "Woher er kommt" },
  { id: "farbe", label: "Was die Farbe verrät" },
  { id: "konsistenz", label: "Fest oder flüssig" },
  { id: "verfluessigen", label: "Flüssig machen" },
  { id: "kueche", label: "In der Küche" },
  { id: "lagern", label: "Lagern" },
  { id: "babys", label: "Honig und Babys" },
];

const textures = [
  { title: "Fest", text: "Kein Grund zur Sorge. Der Honig ist nicht verdorben." },
  { title: "Cremig", text: "Beim Festwerden immer wieder gerührt, so bleiben die Kristalle fein." },
  { title: "Flüssig", text: "Wald- und Tannenhonig bleiben es meist lange." },
];

const uses = [
  { title: "Backen", text: "80 ml Honig statt 100 g Zucker." },
  { title: "Tee", text: "Erst süßen, wenn er trinkwarm ist. Zu viel Hitze schadet den Enzymen und dem Aroma." },
  { title: "Käse", text: "Waldhonig zu Bergkäse. Fertig ist das Vesper." },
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
const inner = "mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24";

export default function HonigwissenPage() {
  return (
    <main>
      <TopicMarker />
      <div className={inner}>
        <h1 className="h-page">Honigwissen</h1>
        <p className="lead mt-4 max-w-xl">Fest geworden? Ganz dunkel? Wohin damit? Kurze Antworten, direkt vom Imker.</p>
        <nav aria-label="Themen" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.id}>
                <a href={`#${topic.id}`} className="press flex min-h-11 items-center rounded-full border-[1.5px] border-ink bg-card px-4 text-sm font-bold hover:bg-honey active:bg-honey">
                  {topic.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <HoneyYear detailed />

      <section id="farbe">
        <h2 className={`${heading} mx-auto max-w-5xl px-4 pt-14 sm:px-6 sm:pt-24`}>
          <span className="marker">Was die Farbe verrät</span>
        </h2>
        <p className="lead mx-auto mt-5 max-w-5xl px-4 pb-8 sm:px-6">
          <span className="block max-w-2xl">
            Heller Honig kommt meist von Blüten, dunkler oft aus dem Wald. Dort saugen Läuse Pflanzensaft und scheiden
            einen Teil des Zuckers wieder aus. Diesen Honigtau sammeln die Bienen ein. Klingt seltsam, schmeckt aber.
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
            <span className="marker">Fest oder flüssig</span>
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
            <span className="marker">Flüssig machen</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Wärme und Geduld, mehr braucht fester Honig nicht. Nur heiß darf es nicht werden, das zerstört die Enzyme.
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
          <Comic name="schuessel" className="hop mb-6 h-44 w-auto sm:h-64" />
          <h2 className={heading}>
            <span className="marker">In der Küche</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Honig süßt und bringt sein eigenes Aroma mit. Milde Sorten halten sich zurück, Waldhonig redet mit.
          </p>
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
              <p className="mt-4 leading-relaxed">Alles in ein Schraubglas geben, Deckel drauf und kräftig schütteln. Fertig.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y dash bg-sage">
        <div className={`${inner} grid items-center gap-8 md:grid-cols-[1fr_auto]`}>
          <p className="h-section">2&nbsp;Millionen Blüten für ein Glas Honig</p>
          <Comic name="blueten" className="hop h-56 w-auto sm:h-80" />
        </div>
      </section>

      <section id="lagern">
        <div className={inner}>
          <Comic name="glas" className="hop mb-6 h-44 w-auto sm:h-64" />
          <h2 className={heading}>
            <span className="marker">Lagern</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Honig ist genügsam. Er mag es kühl, dunkel, trocken und gut verschlossen. Ein Küchenschrank reicht, in den
            Kühlschrank muss er nicht. Nur der Löffel sollte immer sauber und trocken sein.
          </p>
        </div>
      </section>

      <section id="babys" className="border-y dash bg-terra">
        <div className={inner}>
          <h2 className={heading}>
            <span className="marker">Kein Honig für Babys unter einem Jahr</span>
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Honig kann Sporen von Bakterien enthalten. Für größere Kinder und Erwachsene sind sie in der Regel harmlos,
            für Säuglinge können sie gefährlich werden.
          </p>
        </div>
      </section>

      <details className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <summary className="cursor-pointer py-3 font-semibold">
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
