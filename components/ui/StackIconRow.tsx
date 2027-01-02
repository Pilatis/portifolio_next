"use client";

import { STACK_LABELS } from "@/data";
import { cn } from "@/lib/utils";
import { StackTooltip } from "./StackTooltip";

export function normalizeStackIcon(icon: string): string {
  return icon.startsWith("/") ? icon : `/${icon}`;
}

export function getStackLabel(icon: string): string {
  const key = normalizeStackIcon(icon);
  return STACK_LABELS[key] ?? key.replace(/^\/(.*)\.(svg|png)$/i, "$1");
}

export function uniqueStackIcons(icons: string[]): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const icon of icons) {
    const key = normalizeStackIcon(icon);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(icon);
  }

  return unique;
}

export function resolveFullStackIcons(
  iconLists: string[] | undefined,
  iconListsDetail?: string[],
): string[] {
  if (iconListsDetail && iconListsDetail.length > 0) {
    return uniqueStackIcons(iconListsDetail);
  }
  return uniqueStackIcons(iconLists ?? []);
}

type StackIconRowProps = {
  icons: string[];
  maxVisible: number;
  /** Lista completa do item; o +N conta o que não aparece na fileira. */
  fullIcons?: string[];
  size?: "sm" | "md";
  overlap?: "margin" | "translate" | "none";
};

export function StackIconRow({
  icons,
  maxVisible,
  fullIcons,
  size = "md",
  overlap = "margin",
}: StackIconRowProps) {
  const displayIcons = uniqueStackIcons(icons);
  const completeIcons = uniqueStackIcons(fullIcons ?? displayIcons);
  const visibleIcons = displayIcons.slice(0, maxVisible);
  const visibleKeys = new Set(visibleIcons.map(normalizeStackIcon));
  const remainingIcons = completeIcons.filter(
    (icon) => !visibleKeys.has(normalizeStackIcon(icon)),
  );
  const remainingCount = remainingIcons.length;
  const remainingLabel = remainingIcons.map(getStackLabel).join(", ");

  if (visibleIcons.length === 0 && remainingCount === 0) {
    return null;
  }

  const circleSize =
    size === "sm" ? "h-8 w-8 lg:h-10 lg:w-10" : "h-9 w-9";
  const plusText = size === "sm" ? "text-[10px] lg:text-xs" : "text-[11px]";

  const overlapStyle = (index: number) => {
    switch (overlap) {
      case "margin":
        return { marginLeft: index === 0 ? 0 : -8 };
      case "translate":
        return { transform: `translateX(-${5 * index + 2}px)` };
      case "none":
        return undefined;
      default: {
        const exhaustive: never = overlap;
        return exhaustive;
      }
    }
  };

  return (
    <div className="flex items-center">
      {visibleIcons.map((icon, index) => {
        const label = getStackLabel(icon);
        const src = normalizeStackIcon(icon);
        return (
          <StackTooltip key={`${src}-${index}`} label={label}>
            <div
              className={cn(
                "flex items-center justify-center rounded-full border border-white/[0.15] bg-black/80",
                circleSize,
              )}
              style={overlapStyle(index)}
            >
              <img src={src} alt={label} className="h-full w-full object-contain p-2" />
            </div>
          </StackTooltip>
        );
      })}
      {remainingCount > 0 && (
        <StackTooltip
          label={
            remainingLabel
              ? `+${remainingCount}: ${remainingLabel}`
              : `+${remainingCount}`
          }
        >
          <div
            className={cn(
              "flex items-center justify-center rounded-full border border-white/35 bg-[#12162b] font-bold tabular-nums text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
              circleSize,
              plusText,
            )}
            style={overlapStyle(visibleIcons.length)}
            aria-label={`Mais ${remainingCount} stacks: ${remainingLabel}`}
          >
            +{remainingCount}
          </div>
        </StackTooltip>
      )}
    </div>
  );
}
