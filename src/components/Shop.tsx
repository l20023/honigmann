import { ProductCard } from "@/components/ProductCard";
import { products, type Product } from "@/data/products";

export function Shop() {
  return (
    <>
      <Section
        id="shop"
        title="Mein Honig"
        text={["Regionaler Honig direkt vom Imker. Alle Sorten stammen von meinen eigenen Bienen, vom milden Blütenhonig bis zum kräftigen Tannenhonig."]}
        items={products.filter((product) => product.group === "honig")}
        columns="lg:grid-cols-5"
      />
      <Section
        id="spezialitaeten"
        title="Spezialitäten"
        text={[
          "Aus Honig entstehen auch Getränke und Essig: Met ist Wein aus Honig, Bärenfang ein süßer Honiglikör. Direkt aus dem Bienenstock kommen Wabenhonig, Blütenpollen, Bienenwachs und Propolis, das Harz der Bienen.",
          "Die Preise sage ich dir gern persönlich. Leg in den Warenkorb, was dich interessiert, und schick mir die Liste per WhatsApp oder E-Mail.",
        ]}
        items={products.filter((product) => product.group !== "honig")}
        columns="xl:grid-cols-6"
      />
    </>
  );
}

function Section({ id, title, text, items, columns }: { id: string; title: string; text: string[]; items: Product[]; columns: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="border-t dash px-4 py-12 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="section-head">
          <h2 id={`${id}-titel`} className="h-section">
            {title}
          </h2>
          <div className="lead space-y-3">
            {text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className={`shop-grid mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-x-4 ${columns}`}>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
