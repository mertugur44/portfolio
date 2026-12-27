import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mert Uğur — Yazılım Geliştirici",
  description:
    "Kişisel portfolyo: Modern web teknolojileri, sade mimari ve titiz mühendislik yaklaşımıyla üretilmiş projeler.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-void text-parchment font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
