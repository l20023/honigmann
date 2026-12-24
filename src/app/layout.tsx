import type { Metadata, Viewport } from "next";
import { Caprasimo, Courier_Prime, Instrument_Serif } from "next/font/google";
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

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const logo = Caprasimo({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Imkerei Kustermann",
    template: "%s | Imkerei Kustermann",
  },
  description:
    "Honig aus eigener Imkerei von Thomas Kustermann in Kirchheim unter Teck.",
};

export const viewport: Viewport = { themeColor: "#F7EBD9" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${body.variable} ${display.variable} ${logo.variable}`}>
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
