import { Logo } from "@/components/brand/Logo";

export function SearchHeader() {
  return (
    <header>
      <div className="flex items-center gap-3">
        <Logo size={40} />
        <div className="min-w-0">
          <p className="text-xl font-bold leading-tight text-primary">HaHong</p>
          <p className="text-sm text-muted-foreground">
            หาห้องเรียนและตึกคณะมทร.อีสาน
          </p>
        </div>
      </div>

      <h1 className="mt-6 text-[26px] font-bold leading-snug text-foreground">
        พิมพ์เลขห้อง
        <br />
        แล้วเราพาไปถึงหน้าห้อง
      </h1>
    </header>
  );
}
