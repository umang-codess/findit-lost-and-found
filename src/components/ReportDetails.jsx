import StatusTag from "./StatusTag.jsx";
import { findMatches } from "../utils/matching.js";
import { formatDate, formatDateTime } from "../utils/date.js";

export default function ReportDetails({ report, reports, onResolve, onDelete, onSelect }) {
  const isLost = report.type === "lost";
  const isOpen = report.status === "open";
  const matches = isOpen ? findMatches(report, reports) : [];

  function handleDelete() {
    if (window.confirm(`Delete "${report.name}"? This can't be undone.`)) {
      onDelete(report.id);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        <StatusTag report={report} />
        <span className="font-mono text-xs text-ink-soft">
          Reported {formatDateTime(report.createdAt)}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold">{report.name}</h3>
      <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-ink-soft">
        {report.description}
      </p>

      <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">Type</dt>
          <dd>{isLost ? "Lost item" : "Found item"}</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">Category</dt>
          <dd>{report.category}</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">{isLost ? "Last seen at" : "Found at"}</dt>
          <dd className="text-right">{report.location}</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-ink-soft">{isLost ? "Date lost" : "Date found"}</dt>
          <dd>{formatDate(report.date)}</dd>
        </div>
      </dl>

      {!isOpen && (
        <p className="mt-4 rounded-md bg-resolved-soft px-3 py-2 text-sm">
          Resolved on {formatDateTime(report.resolvedAt)}. This report is kept for the record.
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {isOpen && (
          <button type="button" className="btn-primary" onClick={() => onResolve(report.id)}>
            Mark as resolved
          </button>
        )}
        <button
          type="button"
          className="btn-secondary text-lost hover:border-lost"
          onClick={handleDelete}
        >
          Delete report
        </button>
      </div>

      {isOpen && (
        <section className="mt-8">
          <h4 className="flex items-baseline justify-between text-sm font-semibold">
            Possible matches
            <span className="font-mono text-xs font-normal text-ink-soft">{matches.length}</span>
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
            Suggestions only, based on similar names, category and keywords. They are not confirmed
            matches — check the details before contacting anyone.
          </p>

          {matches.length === 0 ? (
            <p className="mt-3 rounded-md border border-dashed border-line px-3 py-4 text-center text-sm text-ink-soft">
              No similar {isLost ? "found" : "lost"} reports yet. New reports are compared
              automatically, so check back later.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line rounded-md border border-line">
              {matches.map((match) => (
                <li key={match.report.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(match.report.id)}
                    className="block w-full px-3 py-2.5 text-left hover:bg-paper"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate text-sm font-medium">{match.report.name}</span>
                      <span className="shrink-0 font-mono text-xs text-ink-soft">
                        {formatDate(match.report.date)}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-ink-soft">
                      {match.report.location}
                    </span>
                    <span className="mt-1.5 flex flex-wrap gap-1">
                      {match.reasons.map((reason) => (
                        <span key={reason} className="rounded bg-paper px-1.5 py-0.5 text-[11px] text-ink-soft">
                          {reason}
                        </span>
                      ))}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
