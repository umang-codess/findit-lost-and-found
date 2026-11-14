import { CATEGORIES, STATUS_FILTERS } from "../constants.js";

export default function Filters({
  search,
  category,
  status,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
}) {
  return (
    <aside className="space-y-4 lg:sticky lg:top-20">
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-ink-soft">Search by name</span>
        <input
          type="search"
          className="input"
          placeholder="e.g. wallet, keys, earphones"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-ink-soft">Category</span>
        <select
          className="input"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="mb-1.5 text-xs font-medium text-ink-soft">Status</legend>
        <div className="grid grid-cols-4 gap-1 rounded-md border border-line bg-surface p-1 lg:grid-cols-2">
          {STATUS_FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={status === option.value}
              onClick={() => onStatusChange(option.value)}
              className={`rounded px-2 py-1.5 text-sm transition-colors ${
                status === option.value
                  ? "bg-ink text-surface"
                  : "text-ink-soft hover:bg-paper hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
