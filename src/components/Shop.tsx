import { ProductCard } from "@/components/ProductCard";
import { products, type Product } from "@/data/products";

export function Shop() {
  return (
    <>
      <Section
        id="shop"
        title="Mein Honig"
        text="Vier fürs Brot, einer zum Backen. Von mild bis harzig, alles aus eigener Imkerei."
        items={products.filter((product) => product.group === "honig")}
        columns="lg:grid-cols-5"
      />
      <Section
        id="spezialitaeten"
        title="Spezialitäten"
        text="Im Bienenstock steckt mehr als Honig. Frag mich einfach nach dem Preis."
        items={products.filter((product) => product.group !== "honig")}
        columns="xl:grid-cols-6"
      />
    </>
  );
}

function Section({ id, title, text, items, columns }: { id: string; title: string; text: string; items: Product[]; columns: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="border-t dash px-4 py-12 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <h2 id={`${id}-titel`} className="h-section text-center">
          {title}
        </h2>
        <p className="lead mx-auto mt-3 max-w-2xl text-balance text-center">{text}</p>
        <ul className={`shop-grid mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-x-4 ${columns}`}>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
