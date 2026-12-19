/* eslint-disable @typescript-eslint/no-explicit-any */
import { Suspense } from "react";
import { getBooks } from "@/lib/books";
import BookGrid from "@/components/book-grid";
import CatalogToolbar from "@/components/catalog-toolbar";
import { Metadata } from "next";

const PAGE_SIZE = 12;

type SP = Promise<{ q?: string; status?: string }>;

export const metadata: Metadata = {
  title: 'Beyond Growing Up',
  description: 'Beyond Growing Up',
  icons: {
    icon: '/favicon.ico',
  },
};


async function BookList({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const status = sp.status ?? "";

  const { items, total } = await getBooks({
    page: 1,
    q,
    status,
    limit: PAGE_SIZE,
  });

  return (
    <BookGrid
      key={`${q}|${status}`}
      initialItems={items as any}
      total={total}
      q={q}
      status={status}
      pageSize={PAGE_SIZE}
    />
  );
}

export default function Home({ searchParams }: { searchParams: SP }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
      <Suspense fallback={null}>
        <CatalogToolbar />
      </Suspense>
      <Suspense fallback={<p>Memuat buku...</p>}>
        <BookList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
