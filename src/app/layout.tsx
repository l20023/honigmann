import type { Metadata, Viewport } from "next";
import { Caprasimo, Courier_Prime, Noto_Serif } from "next/font/google";
import { TrailTracker } from "@/components/BackBar";
import { CartDrawer } from "@/components/CartDrawer";
import { ContactSheet } from "@/components/ContactSheet";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import "./globals.css";

const body = Courier_Prime({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Schmal gestellt über font-stretch in globals.css. Kräftige, enge Buchstaben wie auf einem alten Etikett.
const display = Noto_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const logo = Caprasimo({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.honigmann.store"),
  // Vorschau, wenn jemand den Link per WhatsApp weitergibt. Das Bild ist opengraph-image.jpg.
  openGraph: { type: "website", locale: "de_DE", siteName: "Imkerei Kustermann" },
  title: {
    default: "Honig aus Kirchheim unter Teck | Imkerei Kustermann",
    template: "%s | Imkerei Kustermann",
  },
  description:
    "Regionaler Honig direkt vom Imker: Blütenhonig, Waldhonig und Tannenhonig aus der Imkerei Kustermann in Kirchheim unter Teck, am Fuß der Schwäbischen Alb.",
  keywords: [
    "Honig Kirchheim unter Teck",
    "Imkerei Kirchheim",
    "Honig direkt vom Imker",
    "Regionaler Honig",
    "Honig Schwäbische Alb",
    "Deutscher Imkerhonig",
    "Waldhonig kaufen",
    "Tannenhonig kaufen",
  ],
};

export const viewport: Viewport = { themeColor: "#F7EBD9" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${logo.variable}`}>
      <body className="bg-ivory font-sans text-ink antialiased">
        <Providers>
          <TrailTracker />
          <Header />
          {children}
          <Footer />
          <CartDrawer />
          <ContactSheet />
        </Providers>
      </body>
    </html>
  );
}
