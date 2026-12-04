import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";

export type RecentItem = {
  id: string;
  title: string;
  subtitle: string;
};

export type RecentListProps = {
  items: RecentItem[];
};

export function RecentList({ items }: RecentListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="recent-list-heading">
      <h2
        id="recent-list-heading"
        className="mb-3 text-base font-medium text-muted-foreground"
      >
        ค้นหาล่าสุด
      </h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/room/${item.id}`}
              className="flex min-h-[72px] items-center gap-3.5 rounded-card bg-surface px-4 py-3.5 transition-colors hover:bg-pastel active:bg-pastel"
            >
              <Clock
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold leading-snug text-foreground">
                  {item.title}
                </p>
                <p className="truncate text-base text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
              <ChevronRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-primary"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
