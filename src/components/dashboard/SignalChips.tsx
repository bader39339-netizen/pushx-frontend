import type { Website } from "@/lib/types";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-black/10 bg-black/[.03] px-2 py-0.5 text-xs text-neutral-600 dark:border-white/10 dark:bg-white/[.06] dark:text-neutral-300">
      {children}
    </span>
  );
}

export function SignalChips({ site }: { site: Website }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Chip>{site.monthlyVisits.toLocaleString()} visits/mo</Chip>
      {site.isStaging && <Chip>Staging</Chip>}
      {site.hasDuplicateContent && <Chip>Duplicate content</Chip>}
    </div>
  );
}
