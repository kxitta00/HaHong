"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchForm() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <label
        htmlFor="room-search-input"
        className="mb-2 block text-base font-medium text-muted"
      >
        เลขห้อง
      </label>
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
          />
          <Input
            id="room-search-input"
            type="search"
            inputMode="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="34-707"
            className="h-14 pl-11 text-base"
          />
        </div>
        <Button type="submit" size="lg" className="shrink-0 px-5">
          ค้นหา
        </Button>
      </div>
    </form>
  );
}
