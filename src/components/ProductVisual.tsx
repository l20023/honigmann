import Image from "next/image";
import { ProductArt } from "@/components/ProductArt";
import type { Product } from "@/data/products";

/** Füllt den umgebenden, relativ positionierten Rahmen mit Foto oder Illustration. */
export function ProductVisual({ product, sizes }: { product: Product; sizes: string }) {
  const photo = product.images[0];

  return photo ? (
    <Image src={photo.src} alt="" fill sizes={sizes} className="object-cover" />
  ) : (
    <ProductArt look={product.look} className="absolute inset-0 h-full w-full p-[8%]" />
  );
}
