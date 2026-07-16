"use client";

import type { VisibilityState } from "@/lib/types";

interface VisibilityToggleProps {
  visibility: VisibilityState;
  onChange: (next: VisibilityState) => void;
}

export function VisibilityToggle({ visibility, onChange }: VisibilityToggleProps) {
  const isVisible = visibility === "visible";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isVisible}
      aria-label={isVisible ? "Visible — click to hide" : "Hidden — click to show"}
      onClick={() => onChange(isVisible ? "hidden" : "visible")}
      className="group flex items-center gap-2 rounded-full py-1 pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:ring-visible"
    >
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          isVisible ? "bg-visible" : "bg-hidden"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            isVisible ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
      <span
        className={`text-sm font-medium ${
          isVisible ? "text-visible" : "text-hidden"
        }`}
      >
        {isVisible ? "Visible" : "Hidden"}
      </span>
    </button>
  );
}
