import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vipulsai Atmakuri — Engineering Beyond Limits",
  description:
    "Interactive portfolio of Vipulsai Atmakuri — Java Full Stack Developer. WebGL fluid visuals, neural particle systems, and a 3D project grid.",
  openGraph: {
    title: "Vipulsai Atmakuri — Engineering Beyond Limits",
    description:
      "Java Full Stack Developer · B.Tech Computer Science Engineering, 2025.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-ink-950 text-white antialiased selection:bg-neon-purple/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
