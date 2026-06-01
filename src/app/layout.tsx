import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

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
      <body className={`${outfit.variable} ${jetbrainsMono.variable} min-h-screen bg-neutral-950 text-neutral-100 flex flex-col md:flex-row antialiased font-sans`}>
        {/* Global Navigation sidebar */}
        <Sidebar />
        
        {/* Main Content wrapper */}
        <div className="flex-1 w-full min-h-screen bg-mesh-grid bg-neutral-950 md:pl-20 lg:pl-64 transition-all duration-300">
          {children}
        </div>
      </body>
    </html>
  );
}
