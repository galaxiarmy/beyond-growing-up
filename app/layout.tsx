import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Toko Buku Online",
  description: "Beli buku favoritmu dengan mudah. Pesan langsung lewat WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
       <body className="min-h-screen bg-[#e9e0c9] font-sans text-[#3b3224] antialiased">
{children}</body>
    </html>
  );
}