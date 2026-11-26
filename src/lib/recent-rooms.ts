import type { Room } from "@/data/rooms";

const STORAGE_KEY = "hahong:recent-rooms";
const RECENT_EVENT = "hahong:recent-rooms-change";
const MAX_RECENT = 3;

export interface RecentRoomItem {
  id: string;
  number: string;
  building: string;
  floor: number;
}

const EMPTY_RECENT: RecentRoomItem[] = [];
let cachedRaw: string | null = null;
let cachedParsed: RecentRoomItem[] = EMPTY_RECENT;

export function getRecentRooms(): RecentRoomItem[] {
  if (typeof window === "undefined") return EMPTY_RECENT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_RECENT;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedParsed = EMPTY_RECENT;
      return cachedParsed;
    }
    cachedParsed = parsed
      .filter(
        (item): item is RecentRoomItem =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as RecentRoomItem).id === "string" &&
          typeof (item as RecentRoomItem).number === "string" &&
          typeof (item as RecentRoomItem).building === "string" &&
          typeof (item as RecentRoomItem).floor === "number",
      )
      .slice(0, MAX_RECENT);
    return cachedParsed;
  } catch {
    return EMPTY_RECENT;
  }
}

export function getRecentRoomsServerSnapshot(): RecentRoomItem[] {
  return EMPTY_RECENT;
}

export function subscribeRecentRooms(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(RECENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(RECENT_EVENT, handler);
  };
}

export function saveRecentRoom(
  room: Pick<Room, "id" | "number" | "building" | "floor">,
): void {
  if (typeof window === "undefined") return;
  try {
    const current = getRecentRooms().filter((item) => item.id !== room.id);
    const next: RecentRoomItem[] = [
      {
        id: room.id,
        number: room.number,
        building: room.building,
        floor: room.floor,
      },
      ...current,
    ].slice(0, MAX_RECENT);
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = next;
    window.dispatchEvent(new Event(RECENT_EVENT));
  } catch {
    // Ignore storage errors (private browsing, quota exceeded, etc.)
  }
}
