import type { Metadata } from "next";
import { Fira_Code, Inter } from "next/font/google";
import "../globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const mono = Fira_Code({ subsets: ["latin"], variable: "--mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jordansts.github.io"),
  title: "Jordan Santos, desenvolvedor full stack",
  description: "Desenvolvedor full stack (React, Node.js, .NET) em Sergipe, trabalhando remoto.",
  openGraph: { images: "/foto.png", locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
