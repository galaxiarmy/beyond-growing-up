import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import Header from "@/components/header";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-serif" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Beyond Growing Up",
  description: "Buku anak impor ready stock dan pre order",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${lora.variable} ${dmSans.variable}`}>
      <body className="bg-[#f6f1f1] font-sans text-neutral-900 antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}