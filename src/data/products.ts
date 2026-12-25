import type { ComicName } from "@/components/Comic";

export type ProductImage = {
  src: string;
  alt: string;
};

/** Aussehen der Illustration, die gezeigt wird, solange es noch kein Foto gibt. */
export type ProductLook = {
  shape: "glas" | "flasche" | "figur";
  label: string;
  figure: ComicName;
  /** Farbe des Inhalts */
  fill: string;
  /** Farbe der Sorte, siehe globals.css: Blüte, Wald oder Honig für alles andere aus der Imkerei */
  tile: string;
};

export type ProductGroup = "honig" | "spezialitaet" | "weitere";

export type Product = {
  id: string;
  name: string;
  /** Preis in Cent, null heißt "Auf Anfrage". */
  cents: number | null;
  size: string;
  group: ProductGroup;
  /** Ein Satz für die Kachel, für Leute, die das Produkt nicht kennen */
  short: string;
  about: string;
  taste: string;
  /** Ein bis zwei Wörter für die Kachel */
  tag: string;
  /** Produkt, das wir dazu empfehlen */
  pair: string;
  /** Woraus die Bienen ihn machen und wozu er passt, nur bei Honigen */
  source?: string;
  goesWith?: string;
  /** Grobe Trachtzeit und Farbe, nur bei Honigen */
  season?: string;
  color?: string;
  look: ProductLook;
  images: ProductImage[];
};

// Echte Fotos pro Sorte bei "images" eintragen. Sie ersetzen dann automatisch die Illustration.
export const products: Product[] = [
  {
    id: "fruehjahr",
    name: "Frühjahrs-Blütenhonig",
    cents: 750,
    size: "500 g Glas",
    group: "honig",
    short: "Heller Honig von den ersten Blüten im Jahr",
    about:
      "Der erste Honig des Jahres, von Obstbäumen, Löwenzahn und frühen Wiesenblumen. Er ist mild und passt gut aufs Frühstücksbrot.",
    taste: "Hell, mild und blumig, mit einer zarten Süße. Mit der Zeit wird er oft fest, das ist normal.",
    season: "Frühling",
    color: "Hellgelb",
    tag: "mild",
    pair: "wabenhonig",
    source: "Blütennektar",
    goesWith: "Butterbrot, Joghurt",
    look: { shape: "glas", label: "Frühjahr", figure: "blueten", fill: "#F7D565", tile: "#FBE08A" },
    images: [],
  },
  {
    id: "sommer",
    name: "Sommer-Blütenhonig",
    cents: 750,
    size: "500 g Glas",
    group: "honig",
    short: "Goldener Honig von Blumen und Bäumen im Sommer",
    about:
      "Im Sommer sammeln die Bienen an vielen Blüten gleichzeitig. Deshalb schmeckt dieser Honig jedes Jahr ein bisschen anders.",
    taste: "Voller und würziger als der Frühjahrshonig. Er geht auch im Tee nicht unter.",
    season: "Frühsommer",
    color: "Goldorange",
    tag: "würzig",
    pair: "met",
    source: "Blütennektar",
    goesWith: "Müsli, Tee",
    look: { shape: "glas", label: "Sommer", figure: "sonne", fill: "#E79A24", tile: "#F6B93B" },
    images: [],
  },
  {
    id: "wald",
    name: "Waldhonig",
    cents: 850,
    size: "500 g Glas",
    group: "honig",
    short: "Dunkler, würziger Honig aus dem Wald",
    about:
      "Dieser Honig stammt kaum aus Blüten. Die Bienen sammeln dafür vor allem Honigtau, das sind süße Tropfen auf Blättern und Nadeln.",
    taste: "Malzig, würzig und weniger süß als Blütenhonig. Gehört aufs Vesperbrett, am besten neben ein Stück Bergkäse. Er bleibt meist länger flüssig.",
    season: "Hochsommer",
    color: "Rotbraun",
    tag: "malzig",
    pair: "honigessig",
    source: "vor allem Honigtau",
    goesWith: "Bergkäse, Nüsse",
    look: { shape: "glas", label: "Wald", figure: "baum", fill: "#8A4218", tile: "#E3A06C" },
    images: [],
  },
  {
    id: "tanne",
    name: "Tannenhonig",
    cents: 950,
    size: "500 g Glas",
    group: "honig",
    short: "Sehr dunkler, kräftiger Honig von Tannen",
    about:
      "Ein sehr dunkler, kräftiger Honig. Die Tanne liefert nicht jedes Jahr Honigtau, deshalb ist er etwas Besonderes.",
    taste: "Harzig, würzig und malzig. Er kann lange flüssig bleiben.",
    season: "Spätsommer",
    color: "Schwarzbraun",
    tag: "harzig",
    pair: "baerenfang",
    source: "Honigtau der Tanne",
    goesWith: "Marinade, dunkles Brot",
    look: { shape: "glas", label: "Tanne", figure: "tanne", fill: "#3B1C0E", tile: "#BCC48C" },
    images: [],
  },
  {
    id: "backhonig",
    name: "Backhonig (hitzebehandelt)",
    cents: 400,
    size: "500 g Glas",
    group: "honig",
    short: "Erhitzter Honig zum Backen und Kochen",
    about:
      "Dieser Honig wurde erhitzt, damit er beim Backen und Kochen flüssig bleibt.",
    taste: "Einfacher im Geschmack als die anderen Sorten. Gut für Teig, Glasur und Soße. Fürs Frühstücksbrot nimm lieber eine der anderen vier.",
    tag: "zum Backen",
    pair: "sommer",
    look: { shape: "glas", label: "Backen", figure: "schuessel", fill: "#D9A05B", tile: "#F0DDBD" },
    images: [],
  },
  {
    id: "met",
    name: "Met (Honigwein)",
    cents: null,
    size: "0,5 l, süß oder trocken",
    group: "spezialitaet",
    short: "Wein, der aus Honig statt aus Trauben entsteht",
    about:
      "Wein aus Honig statt aus Trauben. Es gibt ihn süß oder trocken, mit etwa 14 % Alkohol.",
    taste: "Mild und süß oder angenehm trocken. Den Honig schmeckst du immer.",
    tag: "süß oder trocken",
    pair: "baerenfang",
    look: { shape: "flasche", label: "Met", figure: "met", fill: "#F0B64A", tile: "#FBE08A" },
    images: [],
  },
  {
    id: "baerenfang",
    name: "Bärenfang",
    cents: null,
    size: "0,2 l",
    group: "spezialitaet",
    short: "Süßer, kräftiger Likör mit Honig",
    about:
      "Ein kräftiger Likör mit Honig und etwa 30 % Alkohol.",
    taste: "Süß und wärmend, mit deutlichem Honig. Ein kleines Glas reicht.",
    tag: "Likör",
    pair: "met",
    look: { shape: "flasche", label: "Bärenfang", figure: "baer", fill: "#C9772B", tile: "#E3A06C" },
    images: [],
  },
  {
    id: "honigessig",
    name: "Honigessig",
    cents: null,
    size: "0,5 l",
    group: "spezialitaet",
    short: "Milder Essig aus Honig, für Salat und Soße",
    about:
      "Dieser Essig wird aus Honig gemacht. Ein paar Löffel genügen für eine ganze Schüssel Salat.",
    taste: "Mild säuerlich, mit einem Hauch Honig. Auch in der Soße macht er sich gut.",
    tag: "für Salat",
    pair: "wald",
    look: { shape: "flasche", label: "Essig", figure: "salat", fill: "#DB9440", tile: "#BCC48C" },
    images: [],
  },
  {
    id: "propolis",
    name: "Propolis",
    cents: null,
    size: "20 ml",
    group: "spezialitaet",
    short: "Harz, mit dem die Bienen ihren Stock abdichten",
    about:
      "Das Harz, mit dem Bienen ihren Stock abdichten. Du bekommst es als alkoholische Lösung mit 20 ml oder eingerührt in 250 g Honig.",
    taste: "Pur schmeckt es harzig und bitter, im Honig milder.",
    tag: "Bienenharz",
    pair: "fruehjahr",
    look: { shape: "flasche", label: "Propolis", figure: "propolis", fill: "#6B3315", tile: "#F6B93B" },
    images: [],
  },
  {
    id: "wabenhonig",
    name: "Wabenhonig",
    cents: null,
    size: "Vorbestellung im April",
    group: "weitere",
    short: "Honig, der noch in der Wachswabe steckt",
    about:
      "Honig, so wie ihn die Bienen verpacken: mitten in der Wabe. Vorbestellen kannst du ihn im April.",
    taste: "Honig und Wachs schmeckst du zusammen. Wie kräftig, hängt davon ab, was gerade geblüht hat.",
    tag: "ganz natürlich",
    pair: "fruehjahr",
    look: { shape: "figur", label: "", figure: "wabe", fill: "#F6B93B", tile: "#F6B93B" },
    images: [],
  },
  {
    id: "weitere",
    name: "Pollen und Wachs",
    cents: null,
    size: "Nach Absprache",
    group: "weitere",
    short: "Blütenpollen zum Essen, Bienenwachs zum Verarbeiten",
    about:
      "Pollen, Wachs und was der Bienenstock sonst noch hergibt. Sag mir einfach, was du brauchst.",
    taste: "Pollen ist körnig, leicht süß und etwas herb. Wachs duftet nach Honig und ist zum Verarbeiten gedacht.",
    tag: "auf Anfrage",
    pair: "wabenhonig",
    look: { shape: "figur", label: "", figure: "pollen", fill: "#F6B93B", tile: "#FBE08A" },
    images: [],
  },
];

export function productById(id: string) {
  return products.find((product) => product.id === id);
}
