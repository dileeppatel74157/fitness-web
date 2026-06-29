import type { Metadata, Viewport } from "next";
import { cormorant, inter, jakarta } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURUM Athletics — Train Beyond Limits",
  description:
    "A private, members-only luxury fitness club where elite coaching, recovery science, and editorial design meet. Built for athletes who demand excellence.",
  keywords: [
    "luxury gym",
    "private fitness club",
    "personal training",
    "performance coaching",
    "recovery",
    "Aurum Athletics",
  ],
  openGraph: {
    title: "AURUM Athletics — Train Beyond Limits",
    description:
      "Where luxury meets performance. A members-only club for athletes who demand excellence.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
