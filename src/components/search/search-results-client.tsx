"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Search, SearchX, X } from "lucide-react";
import { searchRooms } from "@/data/rooms";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RoomResultCard } from "@/components/search/room-result-card";
import { cn } from "@/lib/utils";

export function SearchResultsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmed = query.trim();
  const results = searchRooms(trimmed);

  function updateQuery(nextValue: string) {
    setQuery(nextValue);
    const nextTrimmed = nextValue.trim();
    const targetUrl = nextTrimmed
      ? `/search?q=${encodeURIComponent(nextTrimmed)}`
      : "/search";
    router.replace(targetUrl, { scroll: false });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateQuery(query);
  }

  function handleClear() {
    updateQuery("");
    inputRef.current?.focus();
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 bg-bg/95 px-5 pb-3 pt-4 backdrop-blur-xs">
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <Link
            href="/"
            aria-label="กลับหน้าแรก"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-pastel active:bg-pastel"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </Link>

          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
            />
            <Input
              ref={inputRef}
              type="text"
              inputMode="text"
              autoComplete="off"
              aria-label="ค้นหาเลขห้อง"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="34-707"
              className="h-12 border-primary pl-10 pr-12 text-base"
            />
            {query ? (
              <button
                type="button"
                onClick={handleClear}
                aria-label="ล้างคำค้น"
                className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pastel text-primary transition-colors hover:bg-line">
                  <X aria-hidden="true" className="h-4 w-4" />
                </span>
              </button>
            ) : null}
          </div>
        </form>
      </header>

      <main className="flex flex-1 flex-col px-5 pb-6 pt-2">
        {results.length > 0 ? (
          <>
            <p className="mb-3.5 text-base text-muted">
              พบ {results.length} ห้อง · แตะห้องที่ต้องการ
            </p>
            <ul className="space-y-3">
              {results.map((room) => (
                <li key={room.id}>
                  <RoomResultCard room={room} query={trimmed} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
              <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-pastel/60 text-primary">
                <SearchX aria-hidden="true" className="h-10 w-10" />
              </div>
              <h1 className="text-2xl font-bold text-ink">
                {trimmed ? `ไม่พบห้อง ${trimmed}` : "พิมพ์เลขห้องที่ต้องการค้นหา"}
              </h1>
              <p className="mt-2.5 max-w-[300px] text-base leading-relaxed text-muted">
                ลองตรวจเลขห้องในตารางเรียนอีกครั้ง หรือพิมพ์แค่ตัวเลขข้างหน้า
                เช่น 34
              </p>
            </div>
            <div className="sticky bottom-0 bg-bg pt-3">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "w-full",
                )}
              >
                ค้นหาใหม่
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
