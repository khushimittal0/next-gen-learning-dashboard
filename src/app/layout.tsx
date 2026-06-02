import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aether Learn - Next-Gen Student Dashboard",
  description: "A futuristic, highly animated education platform dashboard with live data integration, bento grids, and spring-physics animations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${outfit.variable} ${jetbrainsMono.variable} min-h-screen bg-neutral-950 text-neutral-100 flex flex-col antialiased font-sans overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
