import Link from "next/link";
import { DoorOpen, ChevronRight } from "lucide-react";
import type { Room } from "@/data/seed";

export type ResultCardProps = {
  room: Room;
  buildingName: string;
  query: string;
};

function renderHighlightedId(roomId: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) {
    return roomId;
  }

  const index = roomId.toLowerCase().indexOf(trimmed.toLowerCase());
  if (index === -1) {
    return roomId;
  }

  const before = roomId.slice(0, index);
  const match = roomId.slice(index, index + trimmed.length);
  const after = roomId.slice(index + trimmed.length);

  return (
    <>
      {before}
      <span className="text-primary">{match}</span>
      {after}
    </>
  );
}

export function ResultCard({ room, buildingName, query }: ResultCardProps) {
  return (
    <Link
      href={`/room/${room.id}`}
      className="flex min-h-[80px] items-center gap-3.5 rounded-card border border-line bg-background px-4 py-3.5 transition-colors hover:bg-surface active:bg-pastel"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-pastel text-primary">
        <DoorOpen aria-hidden="true" className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xl font-bold leading-snug text-foreground">
          {renderHighlightedId(room.id, query)}
        </p>
        <p className="truncate text-base text-muted-foreground">
          {buildingName} · ชั้น {room.floor}
        </p>
      </div>
      <ChevronRight
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-primary"
      />
    </Link>
  );
}
