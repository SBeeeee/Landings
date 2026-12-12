import type { Metadata } from "next";
import "./globals.css";
import Provider from "@/utils/Provider"
import { display, mono, sans } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Landings — Your business, online in five minutes",
  description: "A simple, shareable page for your salon, gym, tutor business, or studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
