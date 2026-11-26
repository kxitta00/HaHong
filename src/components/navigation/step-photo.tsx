"use client";

import { useRef, type TouchEvent } from "react";
import type { Step } from "@/data/rooms";
import { Badge } from "@/components/ui/badge";
import { StepMarker } from "@/components/navigation/step-marker";

interface StepPhotoProps {
  step: Step;
  tagText: string;
  onOpenLightbox: () => void;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
}

const SWIPE_THRESHOLD = 48;

export function StepPhoto({
  step,
  tagText,
  onOpenLightbox,
  onSwipeNext,
  onSwipePrev,
}: StepPhotoProps) {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);

  function handleTouchStart(event: TouchEvent<HTMLButtonElement>) {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    swipedRef.current = false;
  }

  function handleTouchEnd(event: TouchEvent<HTMLButtonElement>) {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      swipedRef.current = true;
      if (dx < 0) {
        onSwipeNext?.();
      } else {
        onSwipePrev?.();
      }
    }
  }

  function handleClick() {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    onOpenLightbox();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label={`เปิดรูปเต็มจอ: ${step.alt}`}
      className="relative block aspect-[350/380] w-full cursor-zoom-in overflow-hidden rounded-photo bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={step.image}
        alt={step.alt}
        className="h-full w-full object-cover select-none"
        draggable={false}
      />

      <StepMarker marker={step.marker} />

      <Badge
        variant="photoTag"
        className="pointer-events-none absolute right-3 top-3"
      >
        {tagText}
      </Badge>
    </button>
  );
}
