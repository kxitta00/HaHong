import { Search } from "lucide-react";

export type SearchFormProps = {
  defaultValue?: string;
};

export function SearchForm({ defaultValue }: SearchFormProps) {
  return (
    <form action="/search" method="get" className="mt-5">
      <label
        htmlFor="search-room-q"
        className="mb-2 block text-base font-medium text-muted-foreground"
      >
        เลขห้อง
      </label>
      <div className="flex items-center gap-2.5">
        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
          />
          <input
            id="search-room-q"
            name="q"
            type="text"
            defaultValue={defaultValue}
            placeholder="34-707"
            autoComplete="off"
            className="h-14 w-full min-w-0 rounded-button border border-line bg-background pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-14 shrink-0 items-center justify-center rounded-button bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover active:bg-primary-hover"
        >
          ค้นหา
        </button>
      </div>
    </form>
  );
}
