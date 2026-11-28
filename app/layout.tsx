import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { description, indexable, siteUrl, title } from "@/lib/site";
import "./globals.css";

// The same two faces the app ships with. Fraunces is cut at SOFT 100, WONK 1
// and optical size 72 (weights 600 to 900) to keep the file small.
const display = localFont({
  src: "./fonts/fraunces-soft.woff2",
  weight: "600 900",
  variable: "--font-display",
});
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "MicroChef",
  robots: indexable ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "MicroChef",
    title,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ff8c74",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
