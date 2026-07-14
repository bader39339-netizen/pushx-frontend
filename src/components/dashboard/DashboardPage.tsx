"use client";

import { useWebsites } from "@/lib/useWebsites";
import { AddWebsiteForm } from "./AddWebsiteForm";
import { WebsiteList } from "./WebsiteList";

export function DashboardPage() {
  const {
    websites,
    isHydrated,
    addWebsite,
    removeWebsite,
    setVisibility,
    requestAiSuggestion,
    loadExamples,
  } = useWebsites();

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10 sm:py-16">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Site Visibility</h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Show or hide your websites, and ask the assistant for a recommendation on
          each one.
        </p>
      </header>

      <AddWebsiteForm onAdd={addWebsite} />

      {isHydrated ? (
        <WebsiteList
          websites={websites}
          onSetVisibility={setVisibility}
          onRequestAiSuggestion={requestAiSuggestion}
          onRemove={removeWebsite}
          onLoadExamples={loadExamples}
        />
      ) : (
        <div className="animate-pulse space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-24 rounded-xl border border-black/10 bg-black/[.02] dark:border-white/10 dark:bg-white/[.02]"
            />
          ))}
        </div>
      )}
    </main>
  );
}
