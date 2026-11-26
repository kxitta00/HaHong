"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { stepsFor, type Room } from "@/data/rooms";
import { saveRecentRoom } from "@/lib/recent-rooms";
import {
  getAllRoomImageUrls,
  getRecommendedRoute,
  isChoiceStep,
} from "@/lib/room-navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StepProgress } from "@/components/navigation/step-progress";
import { StepPhoto } from "@/components/navigation/step-photo";
import { StepControls } from "@/components/navigation/step-controls";
import { PhotoLightbox } from "@/components/navigation/photo-lightbox";
import { cn } from "@/lib/utils";

interface RoomNavigatorProps {
  room: Room;
}

export function RoomNavigator({ room }: RoomNavigatorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawRouteParam = searchParams.get("route");
  const validRouteFromUrl = room.routes.some((r) => r.id === rawRouteParam)
    ? (rawRouteParam ?? undefined)
    : undefined;

  const [routeId, setRouteId] = useState<string | undefined>(validRouteFromUrl);

  const steps = stepsFor(room, routeId);
  const totalSteps = steps.length;

  const rawStepParam = Number(searchParams.get("step"));
  const initialIndex =
    Number.isInteger(rawStepParam) && rawStepParam >= 1 && rawStepParam <= totalSteps
      ? rawStepParam - 1
      : 0;

  const [stepIndex, setStepIndex] = useState<number>(initialIndex);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const syncUrl = useCallback(
    (nextIndex: number, nextRouteId?: string) => {
      const params = new URLSearchParams();
      params.set("step", String(nextIndex + 1));
      if (nextRouteId) {
        params.set("route", nextRouteId);
      }
      router.replace(`/room/${encodeURIComponent(room.id)}?${params.toString()}`, {
        scroll: false,
      });
    },
    [room.id, router],
  );

  // Save to recent rooms on open
  useEffect(() => {
    saveRecentRoom(room);
  }, [room]);

  // Preload all step images for instant back/forward transitions
  useEffect(() => {
    const urls = getAllRoomImageUrls(room);
    for (const url of urls) {
      const img = new Image();
      img.src = url;
    }
  }, [room]);

  // Scroll back to top whenever step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [stepIndex]);

  // Empty route state
  if (totalSteps === 0) {
    return (
      <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="กลับหน้าแรก"
            className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-surface text-primary transition-colors hover:bg-pastel"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </Link>
          <span className="text-lg font-bold text-ink">ห้อง {room.number}</span>
          <span className="w-11" aria-hidden="true" />
        </header>

        <main className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold text-ink">
            ยังไม่มีเส้นทางสำหรับห้องนี้
          </h1>
          <p className="mt-2 text-base text-muted">
            {room.building} · ชั้น {room.floor}
          </p>
          <Link
            href={`/search?q=${encodeURIComponent(room.number)}`}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "mt-6 w-full max-w-[260px]",
            )}
          >
            กลับไปผลค้นหา
          </Link>
        </main>
      </div>
    );
  }

  const safeIndex = Math.min(stepIndex, totalSteps - 1);
  const currentStep = steps[safeIndex];
  const isFirstStep = safeIndex === 0;
  const isLastStep = safeIndex === totalSteps - 1;
  const isChoice = isChoiceStep(room, safeIndex);

  const activeRoute =
    room.routes.find((r) => r.id === routeId) ?? getRecommendedRoute(room);
  const isRouteStep = safeIndex >= room.approach.length && activeRoute;
  const tagText = isRouteStep
    ? `${activeRoute.label} · ${currentStep.tag}`
    : currentStep.tag;

  function goToStep(targetIndex: number) {
    let nextRoute = routeId;
    if (targetIndex >= room.approach.length && !nextRoute) {
      nextRoute = getRecommendedRoute(room)?.id;
      setRouteId(nextRoute);
    }
    const nextSteps = stepsFor(room, nextRoute);
    const clamped = Math.max(0, Math.min(targetIndex, nextSteps.length - 1));
    setStepIndex(clamped);
    syncUrl(clamped, nextRoute);
  }

  function handlePrev() {
    if (safeIndex > 0) {
      goToStep(safeIndex - 1);
    }
  }

  function handleNext() {
    if (!isChoice && safeIndex < totalSteps - 1) {
      goToStep(safeIndex + 1);
    }
  }

  function handleSelectRoute(selectedRouteId: string) {
    setRouteId(selectedRouteId);
    const nextSteps = stepsFor(room, selectedRouteId);
    const nextIndex = Math.min(safeIndex + 1, nextSteps.length - 1);
    setStepIndex(nextIndex);
    syncUrl(nextIndex, selectedRouteId);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="px-5 pt-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="กลับหน้าแรก"
            className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-surface text-primary transition-colors hover:bg-pastel active:bg-pastel"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </Link>

          <p className="text-lg font-bold text-ink">ห้อง {room.number}</p>

          <p className="min-w-11 text-right text-base font-medium text-muted">
            {safeIndex + 1}/{totalSteps}
          </p>
        </div>

        <div className="mt-2">
          <StepProgress
            total={totalSteps}
            currentIndex={safeIndex}
            onSelectStep={goToStep}
          />
        </div>
      </header>

      <main className="flex flex-1 flex-col px-5 pt-2">
        <Card className="flex items-center justify-between gap-3 bg-pastel px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-sm text-muted">ห้อง {room.number} อยู่ที่</p>
            <p className="text-xl font-bold leading-snug text-ink">
              {room.building}
              {room.wing ? ` ${room.wing}` : ""}
            </p>
          </div>
          <Badge variant="floor">ชั้น {room.floor}</Badge>
        </Card>

        <div className="mt-4">
          <StepPhoto
            step={currentStep}
            tagText={tagText}
            onOpenLightbox={() => setLightboxOpen(true)}
            onSwipeNext={!isChoice && !isLastStep ? handleNext : undefined}
            onSwipePrev={!isFirstStep ? handlePrev : undefined}
          />
        </div>

        <div className="mt-4 pb-4">
          <h1 className="text-[22px] font-bold leading-snug text-ink">
            {currentStep.title}
          </h1>
          <p className="mt-1.5 text-base leading-relaxed text-muted">
            {currentStep.detail}
          </p>
        </div>
      </main>

      <StepControls
        roomNumber={room.number}
        isFirstStep={isFirstStep}
        isLastStep={isLastStep}
        isChoice={isChoice}
        routes={room.routes}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectRoute={handleSelectRoute}
      />

      {lightboxOpen ? (
        <PhotoLightbox
          step={currentStep}
          tagText={tagText}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </div>
  );
}
