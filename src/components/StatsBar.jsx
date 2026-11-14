export default function StatsBar({ reports }) {
  const lostCount = reports.filter((r) => r.type === "lost" && r.status === "open").length;
  const foundCount = reports.filter((r) => r.type === "found" && r.status === "open").length;
  const resolvedCount = reports.filter((r) => r.status === "resolved").length;

  const stats = [
    { label: "Total reports", value: reports.length, dot: "bg-ink" },
    { label: "Still lost", value: lostCount, dot: "bg-lost" },
    { label: "Found, unclaimed", value: foundCount, dot: "bg-found" },
    { label: "Resolved", value: resolvedCount, dot: "bg-resolved" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface px-4 py-3">
          <dt className="flex items-center gap-2 text-xs text-ink-soft">
            <span className={`h-1.5 w-1.5 rounded-full ${stat.dot}`} />
            {stat.label}
          </dt>
          <dd className="mt-1 font-mono text-2xl font-medium">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
