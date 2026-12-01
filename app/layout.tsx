import type { Metadata, Viewport } from "next";
import { Cinzel, EB_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const title = "Collectandpraise | Online Giving";
const shareDescription =
  "Support the mission through a modern church giving experience focused on generosity and community impact.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pastor-johnson.org"),
  title,
  description:
    "A warm, modern church giving page demo focused on generosity, stewardship, and community impact. No payments are processed.",
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description: shareDescription,
    siteName: "Collectandpraise",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: shareDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#7a0d0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${sourceSans.variable} ${garamond.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
