import type { Metadata } from "next";
import { Montserrat, Lora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Agence Laverne | Conseils aménagement, rénovation et jardin",
    template: "%s | Agence Laverne",
  },
  description:
    "Découvrez nos conseils d'experts pour l'aménagement extérieur, la rénovation, la décoration intérieure et l'énergie de votre maison.",
  metadataBase: new URL("https://www.agencelavernepaysagistes.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Agence Laverne",
  },
  alternates: {
    canonical: "https://www.agencelavernepaysagistes.fr",
  },
  other: {
    linkavista: "942365a1a8007c0990a8cb0da305565c707ecc2e",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${lora.variable}`}>
      <head>
        <script
          src="https://mesure.timevo.io/api/script.js"
          data-site-id="d3c2754a437c"
          defer
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
