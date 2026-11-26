"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import {
  getRecentRooms,
  getRecentRoomsServerSnapshot,
  subscribeRecentRooms,
} from "@/lib/recent-rooms";

export function RecentRooms() {
  const items = useSyncExternalStore(
    subscribeRecentRooms,
    getRecentRooms,
    getRecentRoomsServerSnapshot,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="recent-rooms-heading" className="mt-6 px-5">
      <h2
        id="recent-rooms-heading"
        className="mb-3 text-base font-medium text-muted"
      >
        ค้นหาล่าสุด
      </h2>
      <ul className="space-y-3">
        {items.map((room) => (
          <li key={room.id}>
            <Link
              href={`/room/${encodeURIComponent(room.id)}`}
              className="flex min-h-[72px] items-center gap-3.5 rounded-card bg-surface px-4 py-3.5 transition-colors hover:bg-pastel active:bg-pastel"
            >
              <Clock
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-muted"
              />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold leading-snug text-ink">
                  ห้อง {room.number}
                </p>
                <p className="text-base text-muted">
                  {room.building} · ชั้น {room.floor}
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
