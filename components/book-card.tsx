/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { MessageCircle, PackageX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { WhatsAppIcon } from "./whatsapp-icon";
import { waLink } from "@/lib/books";

export function BookCard({ book }: any) {
  const canBuy = book.available && book.stok > 0;

  return (
    <Card className="flex h-full flex-col overflow-hidden border-[#cfc2a0] bg-[#f5f0e1] text-[#3b3224]">
      <div className="relative aspect-[3/4] bg-muted">
        {book.image && (
          <Image
            src={book.image}
            alt={book.nama}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
            className="object-cover"
          />
        )}
      </div>

      <CardContent className="flex-1 space-y-2 p-3 sm:p-4">
        <h2 className="line-clamp-2 text-sm font-semibold leading-tight sm:text-base">
          {book.nama}
        </h2>
        <p className="text-base font-bold sm:text-lg">{book.harga}</p>
        <Badge
          className={
            canBuy
              ? "bg-[#5c4a32] text-[#f5f0e1]"
              : "bg-[#d8ccaa] text-[#6e5f46]"
          }
        >
          {canBuy ? `Stok ${book.stok}` : "Tidak tersedia"}
        </Badge>
      </CardContent>

      <CardFooter className="p-3 pt-0 sm:p-4 sm:pt-0">
        {canBuy ? (
          <a
            href={waLink(book)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-md bg-green-700 px-3 text-sm font-medium text-white transition-colors hover:bg-green-800"
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            <span>Pesan via WhatsApp</span>
          </a>
        ) : (
          <span className="inline-flex h-9 w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-muted px-3 text-sm font-medium text-muted-foreground">
            <PackageX className="size-4 shrink-0" />
            <span>Habis</span>
          </span>
        )}
      </CardFooter>
    </Card>
  );
}
