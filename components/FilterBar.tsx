"use client";

export interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface FilterBarProps {
  options: FilterOption[];
  /** Empty means "All" is active. */
  selected: string[];
  onSelect: (id: string) => void;
  allCount: number;
  allLabel?: string;
  /** `tablist` for exclusive type tabs; `group` for multi-select tags. */
  mode?: "multi" | "single";
  ariaLabel: string;
}

export default function FilterBar({
  options,
  selected,
  onSelect,
  allCount,
  allLabel = "All",
  mode = "multi",
  ariaLabel,
}: FilterBarProps) {
  const allActive = selected.length === 0;
  const isTablist = mode === "single";

  return (
    <div
      className="mb-6 flex flex-wrap justify-center gap-2"
      role={isTablist ? "tablist" : "group"}
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={`sketch-badge ${allActive ? "sketch-badge--active" : ""}`}
        onClick={() => onSelect("all")}
        aria-pressed={isTablist ? undefined : allActive}
        aria-selected={isTablist ? allActive : undefined}
        role={isTablist ? "tab" : undefined}
      >
        {allLabel} · {allCount}
      </button>
      {options.map((opt) => {
        const isActive = selected.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            className={`sketch-badge ${isActive ? "sketch-badge--active" : ""}`}
            onClick={() => onSelect(opt.id)}
            aria-pressed={isTablist ? undefined : isActive}
            aria-selected={isTablist ? isActive : undefined}
            role={isTablist ? "tab" : undefined}
          >
            {opt.label} · {opt.count}
          </button>
        );
      })}
    </div>
  );
}
