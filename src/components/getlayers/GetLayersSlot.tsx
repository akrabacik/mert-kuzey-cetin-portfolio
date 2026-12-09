"use client";

import dynamic from "next/dynamic";
import { slots, type SlotAsset, type SlotName } from "./registry";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("@/components/three/HeroScene").then((m) => m.HeroScene), { ssr: false });

/** Renders whatever asset is assigned to a slot in registry.ts. */
export function GetLayersSlot({ name, className, fallback }: { name: SlotName; className?: string; fallback?: React.ReactNode }) {
  const asset = slots[name] as SlotAsset;
  const base = cn("absolute inset-0", className);
  switch (asset.kind) {
    case "scene":
      return <HeroScene className={base} />;
    case "video":
      return (
        <video
          className={cn(base, "h-full w-full object-cover")}
          src={asset.src}
          poster={asset.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
      );
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img className={cn(base, "h-full w-full object-cover")} src={asset.src} alt={asset.alt ?? ""} loading="lazy" />;
    default:
      return <>{fallback ?? null}</>;
  }
}
