import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unique Boutique | House of Handlooms",
  description:
    "Curated sarees and handlooms — Kanjeevaram silks, organza drapes, and heirloom weaves for every occasion.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased font-body">{children}</body>
    </html>
  );
}
