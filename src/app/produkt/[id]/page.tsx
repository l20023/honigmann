import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackBar } from "@/components/BackBar";
import { BuyBox } from "@/components/BuyBox";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { formatBasePrice, formatPrice } from "@/data/order";
import { productById, products } from "@/data/products";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productById((await params).id);
  return { title: product?.name, description: product?.about };
}

export default async function ProductPage({ params }: Props) {
  const product = productById((await params).id);
  if (!product) notFound();

  const basePrice = formatBasePrice(product);
  const facts = [
    ["Farbe", product.color],
    ["Saison", product.season],
    ["Aus", product.source],
    ["Passt zu", product.goesWith],
  ].filter(([, text]) => text);
  const related = [
    productById(product.pair),
    ...products.filter((item) => item.group === product.group && item.id !== product.id && item.id !== product.pair),
  ].slice(0, 2);

  return (
    <main>
      <BackBar />
      <div className="md:grid md:min-h-[calc(100svh-7rem)] md:grid-cols-2">
        <div style={{ backgroundColor: product.look.tile }} className="relative h-[38svh] md:h-auto">
          <ProductVisual product={product} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="flex flex-col justify-center px-4 pb-14 pt-6 md:pt-8 sm:px-12 lg:px-20">
          <h1 className="h-section text-center">{product.name}</h1>
          <p className="mt-2 text-balance text-center text-lg">
            {formatPrice(product)}, {product.size}
            {basePrice && <span className="block text-sm">{basePrice}</span>}
          </p>
          <div className="mt-5 rounded-2xl border-[1.5px] border-ink bg-card p-5 sm:p-7">
            <BuyBox key={product.id} product={product} />
            <p className="mt-6 leading-relaxed">{product.about}</p>
            <p className="mt-3 leading-relaxed">{product.taste}</p>
            {facts.length > 0 && (
              <dl className="mt-4 border-t dash [&>:last-child]:border-b-0 [&>:last-child]:pb-0">
                {facts.map(([label, text]) => (
                  <div key={label} className="grid grid-cols-[6.75rem_1fr] gap-2 border-b dash py-2.5">
                    <dt className="font-bold">{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {product.group === "honig" && (
            <p className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed">
              Von meinen eigenen Bienen, aus meiner Imkerei in Kirchheim unter Teck. Dafür stehe ich mit meinem Namen.
              <span className="title mt-2 block text-2xl italic">Thomas Kustermann</span>
            </p>
          )}
        </div>
      </div>

      <section className="border-t dash px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="h-section text-center">Passt dazu</h2>
        <ul className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:gap-5">
          {related.map((item) => item && <ProductCard key={item.id} product={item} />)}
        </ul>
      </section>
    </main>
  );
}
