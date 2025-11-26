import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KayakMarket - Compra i ven material de piragüisme",
  description: "El mercat de segona mà exclusiu per a piragüistes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ca">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
