import Link from "next/link";
import { BookOpen, MessageCircle } from "lucide-react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER;
const WA_TEXT = "Halo Admin Beyond Growing Up, mau tanya buku Pre Order";
const WA_LINK = `https://wa.me/${WA}?text=${encodeURIComponent(WA_TEXT)}`;

const steps = [
  {
    title: "Pilih Buku & Order",
    desc: "Lihat katalog Canva/PDF, lalu chat Admin Kiki di WA atau balas list di grup WhatsApp PO.",
  },
  {
    title: "DP 20% & Pantau",
    desc: "Bayar deposit (DP 20% khusus PO impor) saat rekap akhir bulan",
  },
  {
    title: "Pelunasan & Kirim",
    desc: "Saat buku tiba di Indonesia, Admin Dani mengirimkan invoice pelunasan. Begitu lunas, buku langsung dikirim!",
  },
];

export const metadata = { title: "Panduan Order | Beyond Growing Up" };

export default function PanduanOrderPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e35]">
        Panduan Lengkap & Aturan PO
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
        Panduan & Rules Pre-Order Beyond Growing Up
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        Segala hal penting yang perlu diketahui moms & parents sebelum mengikuti
        pre-order buku anak impor dan sastra kurasi pilihan.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/?status=preorder"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#7a2e35] px-5 font-semibold text-white transition hover:bg-[#62242a]"
        >
          <BookOpen className="size-5" />
          Buka Katalog PO Berjalan
        </Link>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 font-semibold text-[#7a2e35] transition hover:bg-neutral-50"
        >
          <MessageCircle className="size-5" />
          Chat Admin WhatsApp
        </a>
      </div>

      <section className="mt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Ringkasan Kilat
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold">
          Ikut Pre-Order dalam 3 Langkah Sederhana
        </h2>
        <p className="mt-2 text-neutral-600">
          Tanpa ribet! Berikut gambaran singkat alur pemesanan buku impor & lokal
          di Beyond Growing Up.
        </p>

        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
            >
              <span className="grid size-10 place-items-center rounded-full bg-[#7a2e35] font-serif text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}