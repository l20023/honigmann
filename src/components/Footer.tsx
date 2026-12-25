import Link from "next/link";
import { email, phone, phoneHref } from "@/data/order";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="kontakt" className="overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[83rem] px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <h2 className="h-section">Kontakt und Impressum</h2>
        <div className="mt-8 grid gap-6 leading-relaxed sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:gap-12">
          <address className="not-italic">
            <p>Thomas Kustermann</p>
            <p>Pfaffenhalde 41</p>
            <p>73230 Kirchheim unter Teck</p>
          </address>
          <div>
            <p>
              Telefon:{" "}
              <a href={phoneHref} className="textlink -my-2 inline-block py-2 decoration-ivory">
                {phone}
              </a>
            </p>
            <p className="mt-2">
              E-Mail:{" "}
              <a href={`mailto:${email}`} className="textlink -my-2 inline-block py-2 decoration-ivory">
                {email}
              </a>
            </p>
          </div>
          <div className="sm:max-lg:col-span-2">
            <p>Angaben gemäß § 5 DDG</p>
            <p className="mt-2">
              <Link href="/datenschutz" className="textlink -my-2 inline-block py-2 decoration-ivory">
                Datenschutz
              </Link>
            </p>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="select-none whitespace-nowrap px-2 text-center font-logo text-[14.6vw] leading-[0.95] text-honey">
        Kustermann
      </p>
      <p className="px-4 pb-6 pt-3 text-center text-sm">© {year} Imkerei Kustermann</p>
    </footer>
  );
}
