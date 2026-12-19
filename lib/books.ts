import "server-only";
import { cacheLife } from "next/cache";
import { supabase } from "@/lib/supabase";

export type Book = {
  id: string;
  title: string;
  image_path: string | null;
  format: string | null;
  language: string | null;
  price: number | null;
  stock: number | null;
  status: string | null;
  description: string | null;
  tags: string | null;
  review_url: string | null;
};

export const PAGE_SIZE = 12;

type Params = { page: number; q: string; status: string; limit?: number };

export async function getBooks({ page, q, status, limit = PAGE_SIZE }: Params) {
  "use cache";
  cacheLife("minutes");

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("books")
    .select(
      "id, title, image_path, format, language, price, stock, status, description, tags, review_url",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to);

  if (q) query = query.ilike("title", `%${q}%`);
  if (status === "ready" || status === "preorder") {
    query = query.eq("status", status);
  }

  const { data, count, error } = await query;
  if (error) throw new Error("Gagal memuat buku");

  const total = count ?? 0;
  return {
    items: (data ?? []) as Book[],
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export function waLink(b: Book) {
  const kind = b.status === "preorder" ? "pre order" : "pesan";
  const text = `Halo, saya mau ${kind} buku "${b.title}" seharga ${rupiah(b.price ?? 0)}.`;
  return `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
