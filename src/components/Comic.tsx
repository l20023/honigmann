import Image from "next/image";

const sizes = {
  bad: [1218, 1425],
  baer: [1206, 1290],
  baum: [1245, 1368],
  biene: [1149, 1383],
  blueten: [1173, 1377],
  glas: [963, 1380],
  imker: [987, 1392],
  met: [1239, 1335],
  mikrowelle: [1284, 1293],
  pollen: [1167, 1311],
  propolis: [1233, 1245],
  salat: [1350, 1383],
  schuessel: [1119, 1338],
  sonne: [1209, 1305],
  tanne: [942, 1482],
  wabe: [1233, 1197],
  wiese: [1389, 1263],
  winter: [1275, 1290],
} as const;

export type ComicName = keyof typeof sizes;

/** Eine der gezeichneten Figuren aus public/comic. Ihre Bewegung steckt in der SVG-Datei selbst. */
export function Comic({ name, className }: { name: ComicName; className?: string }) {
  const [width, height] = sizes[name];
  return <Image src={`/comic/${name}.svg`} alt="" width={width} height={height} className={className} />;
}
