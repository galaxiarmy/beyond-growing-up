"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Book = {
  id: string;
  title: string;
  image_path: string | null;
  format: string;
  price: number | null;
  stock: number;
  status: "ready" | "preorder";
  description?: string | null;
  review_url?: string | null;
};

const WA = process.env.NEXT_PUBLIC_WA_NUMBER;
const SHOPEE = process.env.NEXT_PUBLIC_SHOPEE_URL ?? "#";

const rupiah = (n: number | null) =>
  n ? `Rp ${n.toLocaleString("id-ID")}` : "Hubungi admin";

const formatLabel: Record<string, string> = {
  boardbook: "BB",
  hardcover: "HB",
  softcover: "SC",
  ebook: "EB",
};

const formatName: Record<string, string> = {
  boardbook: "Board Book",
  hardcover: "Hardcover",
  softcover: "Softcover",
  ebook: "E-book",
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function BookCard({ book }: { book: Book }) {
  const [open, setOpen] = useState(false);
  const waText = encodeURIComponent(`Halo, saya mau order: ${book.title}`);
  const waHref = `https://wa.me/${WA}?text=${waText}`;

  function openModal() {
    window.history.pushState(
      { ...window.history.state, bookModal: book.id },
      "",
    );
    setOpen(true);
  }

  function handleOpenChange(next: boolean) {
    if (next) {
      openModal();
      return;
    }
    if (window.history.state?.bookModal === book.id) {
      window.history.back();
    } else {
      setOpen(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    const onPop = () => setOpen(false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPop = () => setOpen(false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [open]);

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-[12px] bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-neutral-100">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Lihat detail ${book.title}`}
            className="absolute inset-0 cursor-pointer"
          >
            {book.image_path && (
              <Image
                src={book.image_path}
                alt={book.title}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-contain p-2 transition duration-300 group-hover:scale-105"
              />
            )}
          </button>

          <span className="pointer-events-none absolute bottom-3 left-3 rounded-[6px] bg-white px-2 py-1 text-xs font-bold shadow">
            {formatLabel[book.format] ?? book.format}
          </span>

          {book.status === "ready" ? (
            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-emerald-700 shadow">
              Tersedia ({book.stock} eks)
            </span>
          ) : (
            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 shadow">
              Pre Order
            </span>
          )}

          {book.review_url && (
            <a
              href={book.review_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Lihat review ${book.title} di Instagram`}
              className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-[#c13584] shadow transition hover:scale-110"
            >
              <InstagramIcon className="size-5" />
            </a>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1 px-2 pb-2 pt-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-left"
          >
            <h3 className="line-clamp-2 min-h-[3rem] font-serif text-base font-semibold leading-snug hover:text-[#7a2e35]">
              {book.title}
            </h3>
          </button>
          <p className="text-sm text-neutral-500">
            {book.status === "ready" ? "Siap Kirim" : "Estimasi tiba menyusul"}
          </p>
          <p className="mt-1 text-lg font-bold text-[#7a2e35]">
            {rupiah(book.price)}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={SHOPEE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#ee4d2d] py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-95"
            >
              Shopee
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25d366] py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-95"
            >
              Order WA
            </a>
          </div>
        </div>
      </article>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[12px] bg-white sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {book.title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Detail buku {book.title}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 sm:grid-cols-[200px_1fr]">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[200px] overflow-hidden rounded-[8px] bg-neutral-100">
              {book.image_path && (
                <Image
                  src={book.image_path}
                  alt={book.title}
                  fill
                  sizes="200px"
                  className="object-contain p-2"
                />
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-neutral-100 px-3 py-1 font-medium">
                  {formatName[book.format] ?? book.format}
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-medium ${
                    book.status === "ready"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {book.status === "ready"
                    ? `Ready (${book.stock} eks)`
                    : "Pre Order"}
                </span>
              </div>

              <p className="text-2xl font-bold text-[#7a2e35]">
                {rupiah(book.price)}
              </p>

              {book.description && (
                <p className="text-sm leading-relaxed text-neutral-600">
                  {book.description}
                </p>
              )}

              {book.review_url && (
                <a
                  href={book.review_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#c13584] hover:underline"
                >
                  <InstagramIcon className="size-4" />
                  Lihat review di Instagram
                  <ExternalLink className="size-3.5" />
                </a>
              )}

              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={SHOPEE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#ee4d2d] py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-95"
                >
                  Shopee
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25d366] py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-95"
                >
                  Order WA
                </a>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
