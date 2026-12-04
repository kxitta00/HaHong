import Link from "next/link";
import { SearchX } from "lucide-react";

export type NotFoundRoomProps = {
  query: string;
};

export function NotFoundRoom({ query }: NotFoundRoomProps) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-pastel/60 text-primary">
        <SearchX aria-hidden="true" className="h-10 w-10" />
      </div>

      <h2 className="text-2xl font-bold text-foreground">
        ไม่พบห้อง {query}
      </h2>

      <p className="mt-2.5 max-w-[300px] text-base leading-relaxed text-muted-foreground">
        ลองตรวจเลขห้องในตารางเรียนอีกครั้ง
        <br />
        หรือพิมพ์แค่ตัวเลขข้างหน้า เช่น 34
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-button bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover active:bg-primary-hover"
      >
        ค้นหาใหม่
      </Link>
    </section>
  );
}
