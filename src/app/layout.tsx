import type { Metadata } from "next";
import { connection } from "next/server";
import "@fontsource-variable/inter";
import "@fontsource/marcellus/latin-400.css";
import "@fontsource/playfair-display/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velloway Hair Studio | Portfolio sample",
  description:
    "A demo landing page for an invented hair salon: services, prices and online booking requests. Built by jdcreative.studiodesign.",
  // An invented business, so keep it out of search results.
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Render on each visit, so the page carries this visit's CSP nonce.
  await connection();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
