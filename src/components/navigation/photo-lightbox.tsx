"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Step } from "@/data/rooms";
import { Badge } from "@/components/ui/badge";
import { StepMarker } from "@/components/navigation/step-marker";

interface PhotoLightboxProps {
  step: Step;
  tagText: string;
  onClose: () => void;
}

export function PhotoLightbox({ step, tagText, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={step.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-xs"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="ปิดรูปเต็มจอ"
        className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-bg/15 text-white transition-colors hover:bg-bg/25"
      >
        <X aria-hidden="true" className="h-6 w-6" />
      </button>

      <div className="relative aspect-[350/380] w-full max-w-[min(92vw,calc(85dvh*350/380))] overflow-hidden rounded-photo">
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
      </div>
    </div>
  );
}
