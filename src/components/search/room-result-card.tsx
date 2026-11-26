import Link from "next/link";
import { Building2, ChevronRight } from "lucide-react";
import type { Room } from "@/data/rooms";
import { splitRoomHighlight } from "@/lib/room-navigation";

interface RoomResultCardProps {
  room: Room;
  query: string;
}

export function RoomResultCard({ room, query }: RoomResultCardProps) {
  const { before, match, after } = splitRoomHighlight(room.number, query);

  return (
    <Link
      href={`/room/${encodeURIComponent(room.id)}`}
      className="flex min-h-[80px] items-center gap-3.5 rounded-card border border-line bg-bg px-4 py-3.5 transition-colors hover:bg-surface active:bg-pastel"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-pastel text-primary">
        <Building2 aria-hidden="true" className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xl font-bold leading-snug text-ink">
          {before}
          {match ? <span className="text-primary">{match}</span> : null}
          {after}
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
  );
}
