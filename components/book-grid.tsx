"use client";

import { useState } from "react";
import type { ComponentProps } from "react";
import { Loader2 } from "lucide-react";
import BookCard from "@/components/book-card";

type Book = ComponentProps<typeof BookCard>["book"];

type Props = {
  initialItems: Book[];
  total: number;
  q: string;
  status: string;
  pageSize: number;
};

export default function BookGrid({ initialItems, total, q, status, pageSize }: Props) {
  const [items, setItems] = useState<Book[]>(initialItems);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const hasMore = items.length < total;

  async function loadMore() {
    setLoading(true);
    setError(false);
    try {
      const p = new URLSearchParams({
        page: String(page + 1),
        limit: String(pageSize),
      });
      if (q) p.set("q", q);
      if (status) p.set("status", status);

      const res = await fetch(`/api/books?${p.toString()}`);
      if (!res.ok) throw new Error("fail");
      const data: { items: Book[] } = await res.json();

      setItems((prev) => {
        const seen = new Set(prev.map((b) => b.id));
        return [...prev, ...data.items.filter((b) => !seen.has(b.id))];
      });
      setPage((n) => n + 1);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return <p className="py-10 text-center text-neutral-500">Buku tidak ditemukan.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <p className="text-sm text-neutral-500">
          Menampilkan {items.length} dari {total} buku
        </p>

        {hasMore && (
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#7a2e35] px-6 font-semibold text-white transition hover:bg-[#62242a] disabled:opacity-60"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {loading ? "Memuat..." : `Tampilkan ${pageSize} buku lagi`}
          </button>
        )}

        {error && (
          <p className="text-sm text-red-600">Gagal memuat. Coba lagi ya.</p>
        )}
      </div>
    </>
  );
}