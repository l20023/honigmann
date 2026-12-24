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
  /** Farbe der Kachel */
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
    size: "500 g Glas",
    group: "honig",
    about:
      "Der erste Honig des Jahres. Die Bienen sammeln ihn, wenn Obstbäume, Löwenzahn und frühe Wiesenblumen blühen.",
    taste: "Hell, mild und blumig, mit einer zarten Süße. Mit der Zeit wird er oft fest. Das ist normal.",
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
    size: "500 g Glas",
    group: "honig",
    about:
      "Im Sommer blüht es kräftiger und vielfältiger. Das schmeckt man auch im Glas.",
    taste: "Voller und würziger als der Frühjahrshonig, mit einer kräftigeren Süße.",
    season: "Sommer",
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
    size: "500 g Glas",
    group: "honig",
    about:
      "Für Waldhonig sammeln die Bienen kaum Blütennektar, sondern vor allem Honigtau: süße Tropfen auf Blättern und Nadeln.",
    taste: "Malzig und würzig, weniger süß als Blütenhonig. Er bleibt meist länger flüssig.",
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
    size: "500 g Glas",
    group: "honig",
    about:
      "Honigtau von der Tanne, dunkel und kräftig. Eine gute Waldernte gibt es nicht in jedem Jahr.",
    taste: "Harzig-würzig und malzig, kaum blumig. Er kann lange flüssig bleiben.",
    season: "Hochsommer",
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
    size: "500 g Glas",
    group: "honig",
    about:
      "Dieser Honig wurde erhitzt, damit er beim Backen und Kochen flüssig bleibt.",
    taste: "Schlichter als die Sortenhonige. Gedacht für Teig, Glasur und Soße, weniger fürs Frühstücksbrot.",
    tag: "zum Backen",
    pair: "sommer",
    look: { shape: "glas", label: "Backen", figure: "schuessel", fill: "#D9A05B", tile: "#F0DDBD" },
    images: [],
  },
  {
    id: "met",
    name: "Met (Honigwein)",
    cents: null,
    size: "0,5 l, süß oder trocken",
    group: "spezialitaet",
    about:
      "Met ist Wein aus Honig statt aus Trauben. Es gibt ihn süß oder trocken, mit etwa 14 % Alkohol.",
    taste: "Mild und süß oder angenehm trocken, immer mit dem Aroma des Honigs.",
    tag: "süß oder trocken",
    pair: "baerenfang",
    look: { shape: "flasche", label: "Met", figure: "met", fill: "#F0B64A", tile: "#FBE08A" },
    images: [],
  },
  {
    id: "baerenfang",
    name: "Bärenfang",
    cents: null,
    size: "0,2 l",
    group: "spezialitaet",
    about:
      "Ein Likör mit Honig, in der kleinen Flasche und mit etwa 30 % Alkohol.",
    taste: "Süß und wärmend, mit deutlichem Honig.",
    tag: "Likör",
    pair: "met",
    look: { shape: "flasche", label: "Bärenfang", figure: "baer", fill: "#C9772B", tile: "#E3A06C" },
    images: [],
  },
  {
    id: "honigessig",
    name: "Honigessig",
    cents: null,
    size: "0,5 l",
    group: "spezialitaet",
    about:
      "Essig, der aus Honig entsteht. Ein paar Löffel genügen für einen ganzen Salat.",
    taste: "Mild säuerlich, mit einem Hauch Honig. Auch gut zum Kochen.",
    tag: "für Salat",
    pair: "wald",
    look: { shape: "flasche", label: "Essig", figure: "salat", fill: "#DB9440", tile: "#BCC48C" },
    images: [],
  },
  {
    id: "propolis",
    name: "Propolis",
    cents: null,
    size: "20 ml",
    group: "spezialitaet",
    about:
      "Mit diesem Harz dichten Bienen ihren Stock ab. Du bekommst es als alkoholische Lösung mit 20 ml oder eingerührt in 250 g Honig.",
    taste: "Harzig und bitter. Die Lösung ist intensiv, im Honig schmeckt es milder.",
    tag: "Kittharz",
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
    about:
      "Honig, wie ihn die Bienen einlagern: mitten in der Wabe. Vorbestellen kannst du ihn im April.",
    taste: "Honig und Wachs schmeckt man zusammen. Wie kräftig, hängt davon ab, was gerade geblüht hat.",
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
    about:
      "Pollen, Wachs und anderes aus dem Bienenstock gebe ich gern auf Anfrage ab.",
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
