import type { Metadata, Viewport } from "next";
import { Cormorant_SC, EB_Garamond, Marcellus_SC } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";
import { site } from "@/config/site";
import "./globals.css";

const cormorantSc = Cormorant_SC({
  variable: "--font-cormorant-sc",
  subsets: ["latin"],
  weight: "600",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const marcellusSc = Marcellus_SC({
  variable: "--font-marcellus-sc",
  subsets: ["latin"],
  weight: "400",
});

const title = `${site.name} | Cantor y guitarrista para misas`;
const description = `${site.artist}, cantor y guitarrista. Más de 17 años sirviendo con la música en la misa.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0c0b0a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      data-scroll-behavior="smooth"
      className={`${cormorantSc.variable} ${ebGaramond.variable} ${marcellusSc.variable} antialiased`}
    >
      <body>
        {/* Scroll reveals start hidden; without JavaScript they must stay visible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-drawing]{--drawn:1!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
