"use client";

import type { VisibilityState, Website } from "@/lib/types";
import { VisibilityToggle } from "./VisibilityToggle";
import { SignalChips } from "./SignalChips";
import { AiSuggestionBadge } from "./AiSuggestionBadge";

interface WebsiteCardProps {
  site: Website;
  onSetVisibility: (id: string, visibility: VisibilityState) => void;
  onRequestAiSuggestion: (id: string) => void;
  onRemove: (id: string) => void;
}

export function WebsiteCard({
  site,
  onSetVisibility,
  onRequestAiSuggestion,
  onRemove,
}: WebsiteCardProps) {
  return (
    <li className="rounded-xl border border-black/10 bg-white/50 p-4 shadow-sm dark:border-white/10 dark:bg-white/[.02]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-medium">{site.name}</h3>
          <a
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="block truncate text-sm text-neutral-500 hover:underline dark:text-neutral-400"
          >
            {site.url}
          </a>
        </div>
        <VisibilityToggle
          visibility={site.visibility}
          onChange={(next) => onSetVisibility(site.id, next)}
        />
      </div>

      <div className="mt-3">
        <SignalChips site={site} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onRequestAiSuggestion(site.id)}
          disabled={site.isAiLoading}
          className="rounded-md border border-black/10 px-3 py-1.5 text-sm font-medium hover:bg-black/[.03] disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/[.06]"
        >
          Ask AI
        </button>
        <button
          type="button"
          onClick={() => onRemove(site.id)}
          className="text-sm text-neutral-400 hover:text-red-500"
        >
          Remove
        </button>
      </div>

      {(site.isAiLoading || site.aiSuggestion) && (
        <div className="mt-3">
          <AiSuggestionBadge
            isLoading={site.isAiLoading}
            suggestion={site.aiSuggestion}
            currentVisibility={site.visibility}
            onApply={(visibility) => onSetVisibility(site.id, visibility)}
          />
        </div>
      )}
    </li>
  );
}
