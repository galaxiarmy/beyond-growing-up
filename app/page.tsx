import { getBooks } from "@/lib/books";
import { BookCard } from "@/components/book-card";

export default async function Home() {
  const books = await getBooks();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl lg:text-4xl">
        Beyond Growing Up
      </h1>

      {books.length === 0 ? (
        <p className="text-muted-foreground">Belum ada buku.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
          {books.map((b) => (
            <BookCard key={b.nama} book={b} />
          ))}
        </div>
      )}
    </main>
  );
}