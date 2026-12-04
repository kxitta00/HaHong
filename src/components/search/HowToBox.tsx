const STEPS = [
  { number: 1, label: "พิมพ์เลขห้อง" },
  { number: 2, label: "เลือกห้อง" },
  { number: 3, label: "เดินตามรูป" },
] as const;

export function HowToBox() {
  return (
    <section
      aria-labelledby="how-to-box-heading"
      className="rounded-card border border-dashed border-line bg-background p-5"
    >
      <h2
        id="how-to-box-heading"
        className="text-base font-bold text-foreground"
      >
        ใช้ยังไง
      </h2>
      <ol className="mt-4 grid grid-cols-3 gap-2 text-center">
        {STEPS.map((step) => (
          <li key={step.number} className="flex flex-col items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pastel text-base font-bold text-primary">
              {step.number}
            </span>
            <span className="text-base leading-snug text-muted-foreground">
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
