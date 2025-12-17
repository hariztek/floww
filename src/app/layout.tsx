import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Spotify Coverflow",
  description: "Experience your Spotify library in a beautiful 3D coverflow interface",
  keywords: ["spotify", "coverflow", "music", "3d", "visualization"],
  authors: [{ name: "Spotify Coverflow" }],
  openGraph: {
    title: "Spotify Coverflow",
    description: "Experience your Spotify library in a beautiful 3D coverflow interface",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}


