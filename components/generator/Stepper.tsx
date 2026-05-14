"use client";

import clsx from "clsx";

const LABELS = ["Brand", "Preview", "Unlock", "Results"];

export function Stepper({ current }: { current: 0 | 1 | 2 | 3 }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <div className="flex items-center justify-between gap-3">
        {LABELS.map((label, i) => {
          const state =
            i < current ? "done" : i === current ? "active" : "upcoming";
          return (
            <div key={label} className="flex-1 flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={clsx(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-display font-semibold transition-all duration-300",
                    state === "active" &&
                      "bg-brand text-white shadow-brand ring-4 ring-brand/15",
                    state === "done" && "bg-ink text-white",
                    state === "upcoming" && "bg-ink-50 text-ink-400"
                  )}
                >
                  {state === "done" ? "✓" : i + 1}
                </span>
                <span
                  className={clsx(
                    "text-xs font-medium hidden sm:inline transition-colors",
                    state === "upcoming" ? "text-ink-400" : "text-ink-700"
                  )}
                >
                  {label}
                </span>
              </div>
              {i < LABELS.length - 1 && (
                <div
                  className={clsx(
                    "flex-1 h-px transition-colors duration-300",
                    i < current ? "bg-ink" : "bg-ink-100"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
