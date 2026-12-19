import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { getBooks, PAGE_SIZE } from "@/lib/books";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const limit = Math.min(50, Math.max(1, Number(sp.get("limit")) || PAGE_SIZE));
  const q = (sp.get("q") ?? "").trim();
  const status = sp.get("status") ?? "";

  try {
    const { items, total, totalPages } = await getBooks({ page, q, status, limit });
    return NextResponse.json({ items, page, limit, total, totalPages });
  } catch (err) {
    console.error("Supabase error:", err);
    return NextResponse.json({ error: "Gagal memuat buku" }, { status: 500 });
  }
}