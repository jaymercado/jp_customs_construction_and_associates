import type { Metadata } from "next";
import { Geist, Fraunces, Allura } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jpcustomconstruction.com"),
  title: {
    default: "JP Customs Construction & Development Corporation | Lemery, Batangas",
    template: "%s | JP Customs Construction",
  },
  description:
    "JP Customs Construction & Associates — design-build firm in Lemery, Batangas. General construction, renovations, and interior & exterior design since 2016.",
  keywords: [
    "JP Customs Construction",
    "construction Lemery",
    "construction Batangas",
    "renovation Philippines",
    "interior design Batangas",
    "design build contractor",
  ],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "JP Customs Construction & Associates",
    title: "JP Customs Construction & Associates",
    description:
      "Design-build firm in Lemery, Batangas. General construction, renovations, and interior & exterior design since 2016.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Customs Construction & Associates",
    description:
      "Design-build firm in Lemery, Batangas. General construction, renovations, and interior & exterior design since 2016.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} ${allura.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
