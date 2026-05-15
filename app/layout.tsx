import type { Metadata } from "next";
import { Syne, Space_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "fretwise — interactive fretboard for guitar & bass",
  description:
    "Visualize scales, modes, arpeggios, and bebop vocabulary across the fretboard with Karplus-Strong audio playback.",
  openGraph: {
    title: "fretwise",
    description:
      "Interactive fretboard editor for guitar and bass. Scales, modes, arpeggios, audio playback.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
