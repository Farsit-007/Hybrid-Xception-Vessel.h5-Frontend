import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RetinaAI — AI-Powered Retinal Disease Detection",
  description:
    "Analyze retinal fundus images with a hybrid deep-learning model. Automatic vessel extraction, 9 supported conditions, and clear confidence reporting.",
  keywords: [
    "RetinaAI",
    "Retinal Disease Detection",
    "Fundus",
    "AI",
    "Medical Imaging",
    "Deep Learning",
  ],
};

export const viewport: Viewport = {
  themeColor: "#050c1f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
