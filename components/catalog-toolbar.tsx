/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Loader2, Search } from "lucide-react";

const DEBOUNCE_MS = 500;

const tabs = [
  { label: "Semua", value: "" },
  { label: "Ready", value: "ready" },
  { label: "Pre Order", value: "preorder" },
];

export default function CatalogToolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlQ = params.get("q") ?? "";
  const status = params.get("status") ?? "";
  const [value, setValue] = useState(urlQ);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(urlQ);
  }, [urlQ]);

  function push(q: string) {
    const next = new URLSearchParams(params.toString());
    next.delete("page");
    if (q) next.set("q", q);
    else next.delete("q");
    const qs = next.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  }

  function onChange(v: string) {
    setValue(v);
    if (timer.current) clearTimeout(timer.current);
    const clean = v.trim();
    if (clean === urlQ) return;
    timer.current = setTimeout(() => push(clean), DEBOUNCE_MS);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (timer.current) clearTimeout(timer.current);
    push(value.trim());
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function tabHref(s: string) {
    const p = new URLSearchParams();
    if (urlQ) p.set("q", urlQ);
    if (s) p.set("status", s);
    const qs = p.toString();
    return qs ? `/?${qs}` : "/";
  }

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-2">
        {tabs.map((t) => (
          <Link
            key={t.value}
            href={tabHref(t.value)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              status === t.value
                ? "border-[#7a2e35] bg-[#7a2e35] text-white"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <form onSubmit={onSubmit} className="relative w-full sm:w-80">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari judul buku"
          className="h-10 w-full rounded-full border border-neutral-200 bg-white pl-9 pr-9 text-sm outline-none focus:border-[#7a2e35]"
        />
        {isPending && (
          <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-neutral-400" />
        )}
      </form>
    </div>
  );
}