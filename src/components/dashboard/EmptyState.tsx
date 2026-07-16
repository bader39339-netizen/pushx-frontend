interface EmptyStateProps {
  onLoadExamples: () => void;
}

export function EmptyState({ onLoadExamples }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-black/10 p-8 text-center dark:border-white/10">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        No websites yet. Add your first one above, or try some examples.
      </p>
      <button
        type="button"
        onClick={onLoadExamples}
        className="mt-3 rounded-md border border-black/10 px-3 py-1.5 text-sm font-medium hover:bg-black/[.03] dark:border-white/10 dark:hover:bg-white/[.06]"
      >
        Load example sites
      </button>
    </div>
  );
}
