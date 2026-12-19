import Papa from "papaparse";

export type Book = {
  nama: string;
  harga: number;
  stok: number;
  available: boolean;
  image: string;
};

export async function getBooks(): Promise<Book[]> {
  const url = process.env.SHEET_CSV_URL;
  if (!url) throw new Error("SHEET_CSV_URL belum diisi");

  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Gagal mengambil sheet: ${res.status}`);

  const csv = await res.text();
  const { data } = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  return data
    .filter((r) => r["Nama"])
    .map((r) => ({
      nama: r["Nama"].trim(),
      harga: Number(r["Harga"]) || 0,
      stok: Number(r["Stok"]) || 0,
      available: (r["Available"] ?? "").trim().toUpperCase() === "TRUE",
      image: (r["Link Buku"] ?? "").trim(),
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