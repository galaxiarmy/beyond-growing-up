import { cacheLife } from "next/cache";
import Papa from "papaparse";

export type Book = {
  nama: string;
  harga: number;
  stok: number;
  available: boolean;
  image: string;
};

const toNumber = (v: unknown) => {
  const digits = String(v ?? "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
};
export async function getBooks(): Promise<Book[]> {
  "use cache";
  cacheLife("minutes");

  const url = process.env.SHEET_CSV_URL;
  if (!url) throw new Error("SHEET_CSV_URL belum diisi");

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal mengambil sheets: ${res.status}`);

  const csv = await res.text();
  const { data } = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase(),
  });

  return data
    .filter((r) => r["nama"])
    .map((r) => ({
      nama: r["nama"].trim(),
      harga: toNumber(r["harga"]),
      stok: toNumber(r["stok"]),
      available:
        String(r["available"] ?? "")
          .trim()
          .toUpperCase() === "TRUE",
      image: String(r["link buku"] ?? "").trim(),
    }));
}

export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export function waLink(b: Book) {
  const text = `Halo, saya mau pesan buku "${b.nama}" seharga ${rupiah(b.harga)}.`;
  return `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
