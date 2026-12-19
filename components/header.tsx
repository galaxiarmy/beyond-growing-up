import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShoppingBag } from "lucide-react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER;
const WA_TEXT = "Halo Admin Beyond Growing Up, mau tanya buku Ready Stock";
const WA_LINK = `https://wa.me/${WA}?text=${encodeURIComponent(WA_TEXT)}`;

const SHOPEE = process.env.NEXT_PUBLIC_SHOPEE_URL ?? "#";

const nav = [
  { href: "/?status=preorder", label: "Katalog PO" },
  { href: "/?status=ready", label: "Ready Stock" },
  { href: "/panduan-order", label: "Panduan Order" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-beyond.jpg"
            alt="Logo Beyond"
            width={48}
            height={48}
            className="rounded-full border border-neutral-200 bg-white object-cover"
          />
          <span className="whitespace-nowrap font-serif text-base font-semibold tracking-wide text-[#7a2e35] sm:text-xl md:text-2xl">
            Beyond Growing Up
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav?.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[17px] text-neutral-700 transition hover:text-[#7a2e35]"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid size-11 place-items-center rounded-full border border-neutral-200 bg-white text-[#7a2e35] transition hover:bg-neutral-50"
          >
            <MessageCircle className="size-5" />
          </a>
          <a
            href={SHOPEE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-[#7a2e35] px-5 font-semibold text-white transition hover:bg-[#62242a]"
          >
            <ShoppingBag className="size-5" />
            <span className="hidden sm:inline">Shopee</span>
          </a>
        </div>
      </div>

      <nav className="flex gap-6 overflow-x-auto border-t border-neutral-100 px-4 py-2 md:hidden">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className="shrink-0 text-sm text-neutral-700"
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
