import StatusTag from "./StatusTag.jsx";
import { formatDate } from "../utils/date.js";

export default function ReportList({
  reports,
  totalCount,
  hasFilters,
  onSelect,
  onClearFilters,
  onReport,
}) {
  if (totalCount === 0) {
    return (
      <section className="rounded-md border border-dashed border-line bg-surface px-6 py-12 text-center">
        <h2 className="font-medium">No reports yet</h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">
          Lost something, or picked up something that isn't yours? Add the first report so others
          can find it.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" className="btn-secondary" onClick={() => onReport("found")}>
            Report found
          </button>
          <button type="button" className="btn-primary" onClick={() => onReport("lost")}>
            Report lost
          </button>
        </div>
      </section>
    );
  }

  if (reports.length === 0) {
    return (
      <section className="rounded-md border border-dashed border-line bg-surface px-6 py-12 text-center">
        <h2 className="font-medium">No reports match your filters</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Try a shorter name, another category or a different status.
        </p>
        <button type="button" className="btn-secondary mt-5" onClick={onClearFilters}>
          Clear filters
        </button>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-md border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-ink-soft">
        <span>
          Showing {reports.length} of {totalCount}
        </span>
        {hasFilters && (
          <button type="button" className="underline-offset-2 hover:text-ink hover:underline" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>

      <ul className="divide-y divide-line">
        {reports.map((report) => (
          <li key={report.id}>
            <button
              type="button"
              onClick={() => onSelect(report.id)}
              className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
            >
              <StatusTag report={report} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className={`truncate font-medium ${report.status === "resolved" ? "text-ink-soft line-through" : ""}`}>
                    {report.name}
                  </p>
                  <span className="shrink-0 font-mono text-xs text-ink-soft">
                    {formatDate(report.date)}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-sm text-ink-soft">
                  {report.category} · {report.location}
                </p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
