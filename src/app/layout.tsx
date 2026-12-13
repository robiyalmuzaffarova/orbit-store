import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORVIA Smart Ring — More in Every Move.",
  description:
    "Health tracking, contactless tap-to-pay, and built-in GPS engineered inside aerospace titanium. Join Early Access or apply as a Beta Test User.",
  keywords: [
    "ORVIA",
    "ORVIA Smart Ring",
    "smart ring",
    "aerospace titanium ring",
    "health tracking",
    "contactless payments",
    "GPS wearable",
  ],
  openGraph: {
    title: "ORVIA Smart Ring — Your world, in orbit.",
    description:
      "Track your wellness, pay with a touch, and navigate freely — distilled into one minimalist smart ring.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07050E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans bg-obsidian text-lavender-mist antialiased selection:bg-lavender/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
