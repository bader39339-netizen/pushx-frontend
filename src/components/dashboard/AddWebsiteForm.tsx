"use client";

import { useId, useState } from "react";
import type { NewWebsiteInput } from "@/lib/types";

interface AddWebsiteFormProps {
  onAdd: (input: NewWebsiteInput) => void;
}

const initialFormState = {
  name: "",
  url: "",
  monthlyVisits: "",
  isStaging: false,
  hasDuplicateContent: false,
};

export function AddWebsiteForm({ onAdd }: AddWebsiteFormProps) {
  const [form, setForm] = useState(initialFormState);
  const [error, setError] = useState<string | null>(null);
  const formId = useId();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const name = form.name.trim();
    const url = form.url.trim();

    if (!name || !url) {
      setError("Name and URL are required.");
      return;
    }
    try {
      new URL(url);
    } catch {
      setError("Enter a valid URL, e.g. https://example.com");
      return;
    }

    onAdd({
      name,
      url,
      monthlyVisits: Number(form.monthlyVisits) || 0,
      isStaging: form.isStaging,
      hasDuplicateContent: form.hasDuplicateContent,
    });

    setForm(initialFormState);
    setError(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-black/10 p-4 dark:border-white/10"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="text-xs font-medium text-neutral-500">
            Name
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Marketing Site"
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-visible dark:border-white/10"
          />
        </div>
        <div>
          <label htmlFor={`${formId}-url`} className="text-xs font-medium text-neutral-500">
            URL
          </label>
          <input
            id={`${formId}-url`}
            type="text"
            value={form.url}
            onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
            placeholder="https://example.com"
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-visible dark:border-white/10"
          />
        </div>
        <div>
          <label
            htmlFor={`${formId}-visits`}
            className="text-xs font-medium text-neutral-500"
          >
            Monthly visits
          </label>
          <input
            id={`${formId}-visits`}
            type="number"
            min={0}
            value={form.monthlyVisits}
            onChange={(e) => setForm((f) => ({ ...f, monthlyVisits: e.target.value }))}
            placeholder="0"
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-visible dark:border-white/10"
          />
        </div>
        <div className="flex items-end gap-4 pb-1.5">
          <label className="flex items-center gap-1.5 text-sm">
            <input
              type="checkbox"
              checked={form.isStaging}
              onChange={(e) => setForm((f) => ({ ...f, isStaging: e.target.checked }))}
            />
            Staging
          </label>
          <label className="flex items-center gap-1.5 text-sm">
            <input
              type="checkbox"
              checked={form.hasDuplicateContent}
              onChange={(e) =>
                setForm((f) => ({ ...f, hasDuplicateContent: e.target.checked }))
              }
            />
            Duplicate content
          </label>
        </div>
      </div>

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        className="mt-3 rounded-md bg-neutral-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
      >
        Add website
      </button>
    </form>
  );
}
