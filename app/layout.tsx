import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--serif" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jordansts.github.io"),
  title: "Jordan Santos de Jesus, desenvolvedor full stack",
  description: "Desenvolvedor full stack (React, Node.js, .NET) em Sergipe, trabalhando remoto.",
  openGraph: { images: "/foto.png", locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
