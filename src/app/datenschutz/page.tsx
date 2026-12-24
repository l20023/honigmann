import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzhinweise der Imkerei Kustermann. Die Website setzt keine eigenen Cookies und hat kein Kontaktformular.",
};

export default function DatenschutzPage() {
  return (
    <main className="px-4 py-14 sm:px-6 sm:py-20">
      <article className="mx-auto max-w-2xl">
        <p className="font-medium text-muted">
          Imkerei Kustermann
        </p>
        <h1 className="title mt-3 text-5xl sm:text-6xl">Datenschutz</h1>
        <p className="mt-6 leading-relaxed text-muted">
          Diese Hinweise beschreiben, was diese Website tatsächlich tut. Es gibt
          kein Kontaktformular, keinen Newsletter und keine eingebundenen
          Kartendienste.
        </p>

        <h2 className="mt-12 title text-3xl">Verantwortlicher</h2>
        <div className="mt-4 space-y-1 leading-relaxed">
          <p>Thomas Kustermann</p>
          <p>Pfaffenhalde 41</p>
          <p>73230 Kirchheim unter Teck</p>
          <p>
            Telefon:{" "}
            <a href="tel:+4970219825382" className="textlink">
              +49 7021 9825382
            </a>
          </p>
          <p>
            E-Mail:{" "}
            <a
              href="mailto:honigmann@ymail.com"
              className="textlink"
            >
              honigmann@ymail.com
            </a>
          </p>
        </div>

        <h2 className="mt-12 title text-3xl">Aufruf der Website</h2>
        <p className="mt-4 leading-relaxed">
          Der Server, der diese Seite ausliefert, verarbeitet technisch
          erforderliche Verbindungsdaten, etwa die IP-Adresse, damit die Seite
          im Browser ankommt. Bilder und Schriften liegen auf demselben
          Server und werden nicht von externen Diensten geladen. Wir
          setzen dafür keine eigenen Analyse- oder Marketingwerkzeuge ein.
        </p>

        <h2 className="mt-12 title text-3xl">Kontakt</h2>
        <p className="mt-4 leading-relaxed">
          Wenn du anrufst oder eine E-Mail schreibst, nimmst du den Kontakt
          selbst auf. Die Angaben gelangen an den jeweiligen Telefon- oder
          E-Mail-Anbieter und an mich, damit ich dir antworten kann.
        </p>

        <h2 className="mt-12 title text-3xl">Warenkorb</h2>
        <p className="mt-4 leading-relaxed">
          Damit dein Warenkorb nach dem Neuladen noch da ist, merkt ihn sich dein
          Browser auf deinem Gerät (Local Storage). Gespeichert werden nur die
          Produkte, die Mengen und der Zeitpunkt der letzten Änderung. Nach 30
          Tagen gilt er nicht mehr und wird beim nächsten Besuch gelöscht. Du
          kannst ihn jederzeit selbst leeren. An mich wird dabei nichts
          übertragen. Das Speichern ist für den Warenkorb nötig (§ 25 Abs. 2
          Nr. 2 TDDDG).
        </p>

        <h2 id="whatsapp" className="mt-12 scroll-mt-24 title text-3xl">
          Bestellung per WhatsApp
        </h2>
        <p className="mt-4 leading-relaxed">
          Dein Warenkorb bleibt zunächst in deinem Browser. Erst wenn du beim Bestellen
          „WhatsApp“ wählst, wird er als Nachrichtentext an WhatsApp übergeben. Wählst du „E-Mail“,
          landet er als Entwurf in deinem Mailprogramm. Vorher
          werden keine Daten an WhatsApp übertragen.
        </p>
        <p className="mt-4 leading-relaxed">
          Wenn du die Nachricht sendest, erhalte ich deine Telefonnummer, deinen
          Profilnamen und den Inhalt der Nachricht. Ich nutze diese Angaben, um
          deine Anfrage zu beantworten und die Bestellung abzuwickeln (Art. 6
          Abs. 1 lit. b DSGVO). Anbieter ist die WhatsApp Ireland Limited, die
          Daten auch in den USA verarbeiten kann. Näheres steht in der{" "}
          <a
            href="https://www.whatsapp.com/legal/privacy-policy-eea"
            target="_blank"
            rel="noopener noreferrer"
            className="textlink"
          >
            Datenschutzrichtlinie von WhatsApp
          </a>
          . Du kannst stattdessen jederzeit anrufen oder eine E-Mail schreiben.
        </p>

        <h2 className="mt-12 title text-3xl">Cookies</h2>
        <p className="mt-4 leading-relaxed">
          Diese Website setzt selbst keine Cookies. Nur dein Warenkorb wird wie
          oben beschrieben in deinem Browser gemerkt. Es findet keine Reichweitenmessung
          und keine Werbung statt.
        </p>

        <h2 className="mt-12 title text-3xl">Deine Rechte</h2>
        <p className="mt-4 leading-relaxed">
          Du kannst Auskunft, Berichtigung, Löschung oder Einschränkung der
          Verarbeitung verlangen, soweit dazu Daten bei mir vorliegen. Außerdem
          hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu
          beschweren. Für Baden-Württemberg ist das der Landesbeauftragte für
          den Datenschutz und die Informationsfreiheit Baden-Württemberg.
        </p>

        <p className="mt-12">
          <Link href="/" className="textlink inline-block py-2.5">
            Zur Startseite
          </Link>
        </p>
      </article>
    </main>
  );
}
