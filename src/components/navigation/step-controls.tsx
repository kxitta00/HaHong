import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardList } from "lucide-react";
import type { Route } from "@/data/rooms";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FEEDBACK_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScD-OzTyAelnFyJLAn0fUcwpYrm-fEeGrmvDPo6thfog9e1_g/viewform";

interface StepControlsProps {
  roomNumber: string;
  isFirstStep: boolean;
  isLastStep: boolean;
  isChoice: boolean;
  routes: Route[];
  onPrev: () => void;
  onNext: () => void;
  onSelectRoute: (routeId: string) => void;
}

export function StepControls({
  roomNumber,
  isFirstStep,
  isLastStep,
  isChoice,
  routes,
  onPrev,
  onNext,
  onSelectRoute,
}: StepControlsProps) {
  const backSearchHref = `/search?q=${encodeURIComponent(roomNumber)}`;

  if (isChoice) {
    return (
      <div className="sticky bottom-0 z-10 mt-auto bg-bg/95 px-5 pb-6 pt-3 backdrop-blur-xs">
        <p className="mb-2 text-sm font-medium text-muted">เลือกทางเข้า</p>
        <div className="flex items-stretch gap-2.5">
          {isFirstStep ? (
            <Link
              href={backSearchHref}
              aria-label="กลับไปผลค้นหา"
              className={cn(
                buttonVariants({ variant: "outline", size: "iconLg" }),
                "h-16 w-14 shrink-0",
              )}
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </Link>
          ) : (
            <Button
              variant="outline"
              size="iconLg"
              onClick={onPrev}
              aria-label="ขั้นก่อนหน้า"
              className="h-16 w-14 shrink-0"
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </Button>
          )}

          {routes.map((route) => (
            <Button
              key={route.id}
              variant={route.recommended ? "default" : "outlinePrimary"}
              size="choice"
              onClick={() => onSelectRoute(route.id)}
              className="flex-1 flex-col gap-0.5"
            >
              <span className="text-[17px] font-bold leading-tight">
                {route.label}
              </span>
              <span
                className={cn(
                  "text-xs font-normal leading-tight",
                  route.recommended ? "text-white/90" : "text-muted",
                )}
              >
                {route.hint}
              </span>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  if (isLastStep) {
    return (
      <div className="sticky bottom-0 z-10 mt-auto bg-bg/95 px-5 pb-6 pt-3 backdrop-blur-xs">
        <div className="flex flex-col gap-2.5">
          <a
            href={FEEDBACK_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "w-full",
            )}
          >
            <ClipboardList aria-hidden="true" className="h-5 w-5" />
            ทำแบบสอบถามหลังทดลองใช้
          </a>

          <div className="flex items-center gap-3">
            {isFirstStep ? (
              <Link
                href={backSearchHref}
                aria-label="กลับไปผลค้นหา"
                className={cn(
                  buttonVariants({ variant: "outline", size: "iconLg" }),
                  "shrink-0",
                )}
              >
                <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              </Link>
            ) : (
              <Button
                variant="outline"
                size="iconLg"
                onClick={onPrev}
                aria-label="ขั้นก่อนหน้า"
                className="shrink-0"
              >
                <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              </Button>
            )}

            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outlinePrimary", size: "lg" }),
                "flex-1",
              )}
            >
              ค้นหาห้องอื่น
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sticky bottom-0 z-10 mt-auto bg-bg/95 px-5 pb-6 pt-3 backdrop-blur-xs">
      <div className="flex items-center gap-3">
        {isFirstStep ? (
          <Link
            href={backSearchHref}
            aria-label="กลับไปผลค้นหา"
            className={cn(
              buttonVariants({ variant: "outline", size: "iconLg" }),
              "shrink-0",
            )}
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </Link>
        ) : (
          <Button
            variant="outline"
            size="iconLg"
            onClick={onPrev}
            aria-label="ขั้นก่อนหน้า"
            className="shrink-0"
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </Button>
        )}

        <Button
          variant="default"
          size="lg"
          onClick={onNext}
          aria-label="ขั้นถัดไป"
          className="flex-1"
        >
          <ArrowRight aria-hidden="true" className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
