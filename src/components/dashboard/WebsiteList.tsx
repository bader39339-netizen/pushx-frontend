import type { VisibilityState, Website } from "@/lib/types";
import { WebsiteCard } from "./WebsiteCard";
import { EmptyState } from "./EmptyState";

interface WebsiteListProps {
  websites: Website[];
  onSetVisibility: (id: string, visibility: VisibilityState) => void;
  onRequestAiSuggestion: (id: string) => void;
  onRemove: (id: string) => void;
  onLoadExamples: () => void;
}

export function WebsiteList({
  websites,
  onSetVisibility,
  onRequestAiSuggestion,
  onRemove,
  onLoadExamples,
}: WebsiteListProps) {
  if (websites.length === 0) {
    return <EmptyState onLoadExamples={onLoadExamples} />;
  }

  return (
    <ul className="flex flex-col gap-3">
      {websites.map((site) => (
        <WebsiteCard
          key={site.id}
          site={site}
          onSetVisibility={onSetVisibility}
          onRequestAiSuggestion={onRequestAiSuggestion}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
