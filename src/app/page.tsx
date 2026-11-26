import { MapPin } from "lucide-react";
import { SearchForm } from "@/components/search/search-form";
import { RecentRooms } from "@/components/search/recent-rooms";

const HOW_IT_WORKS = [
  { step: 1, label: "พิมพ์เลขห้อง" },
  { step: 2, label: "เลือกห้อง" },
  { step: 3, label: "เดินตามรูป" },
] as const;

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col pb-7">
      <section className="rounded-b-[28px] bg-surface px-5 pb-7 pt-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-primary text-white">
            <MapPin aria-hidden="true" className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xl font-bold leading-tight text-primary">
              HaHong
            </p>
            <p className="text-sm text-muted">
              หาห้องเรียนและตึกคณะมทร.อีสาน
            </p>
          </div>
        </div>

        <h1 className="mt-6 text-[26px] font-bold leading-snug text-ink">
          พิมพ์เลขห้อง
          <br />
          แล้วเราพาไปถึงหน้าห้อง
        </h1>

        <SearchForm />
      </section>

      <RecentRooms />

      <section
        aria-labelledby="how-it-works-heading"
        className="mt-auto px-5 pt-8"
      >
        <div className="rounded-card border border-dashed border-line bg-bg p-5">
          <h2
            id="how-it-works-heading"
            className="text-base font-bold text-ink"
          >
            ใช้ยังไง
          </h2>
          <ol className="mt-4 grid grid-cols-3 gap-2 text-center">
            {HOW_IT_WORKS.map((item) => (
              <li key={item.step} className="flex flex-col items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pastel text-base font-bold text-primary">
                  {item.step}
                </span>
                <span className="text-base leading-snug text-muted">
                  {item.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
