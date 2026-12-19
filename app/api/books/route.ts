import { NextResponse } from "next/server";
import { getBooks } from "@/lib/books";

export const revalidate = 60;

export async function GET() {
  try {
    const books = await getBooks();
    return NextResponse.json({ ok: true, data: books });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Terjadi kesalahan";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}