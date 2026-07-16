import type { AiSuggestion, VisibilityState } from "@/lib/types";

interface AiSuggestionBadgeProps {
  isLoading?: boolean;
  suggestion?: AiSuggestion;
  currentVisibility: VisibilityState;
  onApply: (visibility: VisibilityState) => void;
}

export function AiSuggestionBadge({
  isLoading,
  suggestion,
  currentVisibility,
  onApply,
}: AiSuggestionBadgeProps) {
  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        Thinking…
      </div>
    );
  }

  if (!suggestion) return null;

  const matchesCurrent = suggestion.recommended === currentVisibility;

  return (
    <div
      className={`rounded-lg border p-3 text-sm ${
        suggestion.recommended === "visible"
          ? "border-visible/30 bg-visible-soft"
          : "border-hidden/30 bg-hidden-soft"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium">
          Suggest:{" "}
          <span
            className={
              suggestion.recommended === "visible" ? "text-visible" : "text-hidden"
            }
          >
            {suggestion.recommended === "visible" ? "Visible" : "Hidden"}
          </span>
        </p>
        {!matchesCurrent && (
          <button
            type="button"
            onClick={() => onApply(suggestion.recommended)}
            className="shrink-0 rounded-md bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Apply suggestion
          </button>
        )}
      </div>
      <p className="mt-1 text-neutral-600 dark:text-neutral-300">{suggestion.reason}</p>
      <p className="mt-1.5 text-xs italic text-neutral-400 dark:text-neutral-500">
        Simulated AI suggestion — runs locally, no external API call.
      </p>
    </div>
  );
}
