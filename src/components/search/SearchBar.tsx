import Link from "next/link";
import { ChevronLeft, Search, X } from "lucide-react";

export type SearchBarProps = {
  query: string;
};

export function SearchBar({ query }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2.5">
      <Link
        href="/"
        aria-label="กลับหน้าแรก"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-pastel active:bg-pastel"
      >
        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
      </Link>

      <form action="/search" method="get" className="relative min-w-0 flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
        />
        <input
          name="q"
          type="text"
          defaultValue={query}
          placeholder="34-707"
          aria-label="ค้นหาเลขห้อง"
          autoComplete="off"
          className="h-12 w-full min-w-0 rounded-button border border-primary bg-background pl-11 pr-12 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
        <Link
          href="/"
          aria-label="ล้างคำค้น"
          className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pastel text-primary transition-colors hover:bg-line">
            <X aria-hidden="true" className="h-4 w-4" />
          </span>
        </Link>
      </form>
    </div>
  );
}
