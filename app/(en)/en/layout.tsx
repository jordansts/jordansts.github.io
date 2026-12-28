import type { Metadata } from "next";
import { Fira_Code, Inter } from "next/font/google";
import "../../globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const mono = Fira_Code({ subsets: ["latin"], variable: "--mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jordansts.github.io"),
  title: "Jordan Santos, full stack developer",
  description: "Full stack developer (React, Node.js, .NET) from Brazil, working remotely.",
  openGraph: { images: "/foto.png", locale: "en_US", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
