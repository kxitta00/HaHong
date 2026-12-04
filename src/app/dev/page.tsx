import type { Room } from "@/data/seed";
import { Logo } from "@/components/brand/Logo";
import { MobilePage } from "@/components/layout/MobilePage";
import { HowToBox } from "@/components/search/HowToBox";
import { NotFoundRoom } from "@/components/search/NotFoundRoom";
import { RecentList } from "@/components/search/RecentList";
import { ResultCard } from "@/components/search/ResultCard";
import { ResultSummary } from "@/components/search/ResultSummary";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchForm } from "@/components/search/SearchForm";
import { SearchHeader } from "@/components/search/SearchHeader";

const SAMPLE_RECENT = [
  { id: "34-707", title: "ห้อง 34-707", subtitle: "อาคาร 34 · ชั้น 7" },
  { id: "2105", title: "ห้อง 2105", subtitle: "อาคาร 2 · ชั้น 1" },
];

const SAMPLE_ROOMS: Room[] = [
  {
    id: "34-701",
    buildingId: "34",
    number: "701",
    name: "ห้องประชุม",
    side: "B",
    floor: 7,
    aliases: [],
    published: true,
  },
  {
    id: "34-705",
    buildingId: "34",
    number: "705",
    name: "ห้องพักอาจารย์",
    side: "A",
    floor: 7,
    aliases: [],
    published: true,
  },
  {
    id: "34-707",
    buildingId: "34",
    number: "707",
    name: "ห้องปฏิบัติการคอมพิวเตอร์ 3",
    side: "A",
    floor: 7,
    aliases: ["คอม 3"],
    published: true,
  },
];

function ShowcaseFrame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center gap-2.5">
      <h2 className="w-[390px] max-w-full text-sm font-semibold text-muted-foreground">
        {title}
      </h2>
      <div className="w-[390px] max-w-full overflow-hidden rounded-[24px] border border-line bg-background shadow-sm">
        {children}
      </div>
    </section>
  );
}

export default function DevPage() {
  return (
    <main className="min-h-dvh bg-locked-bg px-4 py-8">
      <div className="mx-auto flex max-w-[440px] flex-col gap-8">
        <div className="text-center">
          <h1 className="text-xl font-bold text-foreground">
            HaHong UI · ใบงาน 001
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            กรอบตัวอย่างกว้าง 390px
          </p>
        </div>

        <ShowcaseFrame title="Logo (size=40 / size=36)">
          <div className="flex items-center gap-4 p-5">
            <Logo size={40} />
            <Logo size={36} />
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title="SearchHeader + SearchForm">
          <div className="rounded-b-[28px] bg-surface px-5 pb-7 pt-8">
            <SearchHeader />
            <SearchForm />
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title="RecentList (2 รายการ)">
          <div className="p-5">
            <RecentList items={SAMPLE_RECENT} />
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title="RecentList (items={[]} — ต้องว่าง)">
          <div className="p-5 text-sm text-muted-foreground">
            <RecentList items={[]} />
            <p>(ถ้าว่างจะไม่แสดง RecentList)</p>
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title="HowToBox">
          <div className="p-5">
            <HowToBox />
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title='SearchBar + ResultSummary + ResultCard (query="34-7")'>
          <div className="space-y-4 p-5">
            <SearchBar query="34-7" />
            <ResultSummary count={SAMPLE_ROOMS.length} />
            <div className="space-y-3">
              {SAMPLE_ROOMS.map((room) => (
                <ResultCard
                  key={room.id}
                  room={room}
                  buildingName="อาคาร 34"
                  query="34-7"
                />
              ))}
            </div>
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title='SearchBar + NotFoundRoom (query="9999")'>
          <div className="flex min-h-[600px] flex-col p-5">
            <SearchBar query="9999" />
            <div className="flex flex-1 flex-col justify-center py-8">
              <NotFoundRoom query="9999" />
            </div>
          </div>
        </ShowcaseFrame>

        <ShowcaseFrame title="MobilePage (มี top: SearchHeader + SearchForm / children: HowToBox)">
          <MobilePage
            top={
              <>
                <SearchHeader />
                <SearchForm />
              </>
            }
          >
            <HowToBox />
          </MobilePage>
        </ShowcaseFrame>

        <ShowcaseFrame title='MobilePage (ไม่มี top: SearchBar + ResultSummary + ResultCard)'>
          <MobilePage>
            <SearchBar query="34-7" />
            <ResultSummary count={1} />
            <ResultCard
              room={SAMPLE_ROOMS[2]}
              buildingName="อาคาร 34"
              query="34-7"
            />
          </MobilePage>
        </ShowcaseFrame>
      </div>
    </main>
  );
}
