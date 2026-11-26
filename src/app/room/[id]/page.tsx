import { Suspense } from "react";
import Link from "next/link";
import { getRoom, rooms } from "@/data/rooms";
import { buttonVariants } from "@/components/ui/button";
import { RoomNavigator } from "@/components/navigation/room-navigator";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return rooms.map((room) => ({ id: room.id }));
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const room = getRoom(decodedId);

  if (!room) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <h1 className="text-2xl font-bold text-ink">ไม่พบห้อง {decodedId}</h1>
        <p className="mt-2 text-base text-muted">
          ลองกลับไปค้นหาเลขห้องใหม่อีกครั้ง
        </p>
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "mt-6 w-full max-w-[260px]",
          )}
        >
          ค้นหาใหม่
        </Link>
      </main>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center px-5 text-base text-muted">
          กำลังโหลดเส้นทาง...
        </div>
      }
    >
      <RoomNavigator room={room} />
    </Suspense>
  );
}
