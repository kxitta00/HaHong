import { cn } from "@/lib/utils";

interface StepProgressProps {
  total: number;
  currentIndex: number;
  onSelectStep: (index: number) => void;
}

export function StepProgress({
  total,
  currentIndex,
  onSelectStep,
}: StepProgressProps) {
  return (
    <nav aria-label="ความคืบหน้าขั้นตอน" className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, idx) => {
        const isCompletedOrCurrent = idx <= currentIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectStep(idx)}
            aria-label={`ไปยังขั้นที่ ${idx + 1} จาก ${total}`}
            aria-current={idx === currentIndex ? "step" : undefined}
            className="group flex h-6 flex-1 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span
              className={cn(
                "block h-1.5 w-full rounded-full transition-colors",
                isCompletedOrCurrent
                  ? "bg-primary"
                  : "bg-pastel group-hover:bg-line",
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
