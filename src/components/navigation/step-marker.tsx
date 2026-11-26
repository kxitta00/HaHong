import type { Marker } from "@/data/rooms";
import { cn } from "@/lib/utils";

interface StepMarkerProps {
  marker?: Marker | Marker[];
}

function SingleMarker({ marker }: { marker: Marker }) {
  if (marker.kind === "arrow") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square"
        style={{
          left: `${marker.x}%`,
          top: `${marker.y}%`,
          width: `${marker.size ?? 23}%`,
          transform: `translate(-50%, -50%) rotate(${marker.rotate}deg)`,
        }}
      >
        <svg viewBox="0 0 80 80" className="h-full w-full overflow-visible">
          <path
            d="M8 40H54"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M48 22L74 40L48 58Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M8 40H54"
            stroke="#FF8A3D"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path d="M48 22L74 40L48 58Z" fill="#FF8A3D" />
        </svg>
      </div>
    );
  }

  if (marker.kind === "circle") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square rounded-full border-[5px] border-marker"
        style={{
          left: `${marker.x}%`,
          top: `${marker.y}%`,
          width: `${marker.size}%`,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 0 3px #fff, inset 0 0 0 3px #fff",
        }}
      />
    );
  }

  if (marker.kind === "ring") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square rounded-full border-[3px] border-primary"
        style={{
          left: `${marker.x}%`,
          top: `${marker.y}%`,
          width: `${marker.size}%`,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 0 2px #fff, inset 0 0 0 2px #fff",
        }}
      />
    );
  }

  if (marker.kind === "labels") {
    return (
      <>
        {marker.items.map((item) => (
          <div
            key={item.text}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute flex aspect-square w-[16%] items-center justify-center rounded-full text-[26px] font-bold leading-none shadow-sm",
              item.highlight
                ? "border-[4px] border-bg bg-primary text-white"
                : "border-[3px] border-primary bg-bg text-primary",
            )}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {item.text}
          </div>
        ))}
      </>
    );
  }

  return null;
}

export function StepMarker({ marker }: StepMarkerProps) {
  if (!marker) return null;

  const markers = Array.isArray(marker) ? marker : [marker];

  return (
    <>
      {markers.map((item, idx) => (
        <SingleMarker key={`${item.kind}-${idx}`} marker={item} />
      ))}
    </>
  );
}
