import type { Room, Route } from "@/data/rooms";

/**
 * Resolve the recommended (or first) route for a room.
 */
export function getRecommendedRoute(room: Room): Route | undefined {
  return room.routes.find((r) => r.recommended) ?? room.routes[0];
}

/**
 * Determine if the given step index is the entrance choice step
 * (the last step of `approach` when the room has more than 1 route).
 */
export function isChoiceStep(room: Room, stepIndex: number): boolean {
  return room.routes.length > 1 && stepIndex === room.approach.length - 1;
}

/**
 * Return all unique image URLs across approach and all routes for preloading.
 */
export function getAllRoomImageUrls(room: Room): string[] {
  const urls = new Set<string>();
  for (const step of room.approach) {
    urls.add(step.image);
  }
  for (const route of room.routes) {
    for (const step of route.steps) {
      urls.add(step.image);
    }
  }
  return Array.from(urls);
}

/**
 * Split a room number into [before, match, after] to highlight the matched portion.
 */
export function splitRoomHighlight(
  roomNumber: string,
  query: string,
): { before: string; match: string; after: string } {
  const normalized = query.trim().replace(/\s+/g, "");
  if (!normalized) {
    return { before: roomNumber, match: "", after: "" };
  }

  if (roomNumber.startsWith(normalized)) {
    return {
      before: "",
      match: roomNumber.slice(0, normalized.length),
      after: roomNumber.slice(normalized.length),
    };
  }

  const dashIdx = roomNumber.indexOf("-");
  if (dashIdx !== -1) {
    const afterDash = roomNumber.slice(dashIdx + 1);
    if (afterDash.startsWith(normalized)) {
      return {
        before: roomNumber.slice(0, dashIdx + 1),
        match: afterDash.slice(0, normalized.length),
        after: afterDash.slice(normalized.length),
      };
    }
  }

  return { before: roomNumber, match: "", after: "" };
}
