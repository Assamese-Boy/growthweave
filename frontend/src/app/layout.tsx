import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DemoStoreProvider } from "@/services/demo-store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GrowthWeave | Education, College Discovery & Career Management Platform",
    template: "%s | GrowthWeave",
  },
  description:
    "Centralized digital ecosystem by Aajori Private Limited connecting students, colleges, recruiters, and administrators across Assam, Northeast India, and beyond.",
  icons: {
    icon: "/growthweave-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <DemoStoreProvider>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
        </DemoStoreProvider>
      </body>
    </html>
  );
}
