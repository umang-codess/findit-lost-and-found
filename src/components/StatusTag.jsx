export default function StatusTag({ report }) {
  if (report.status === "resolved") {
    return <span className="tag bg-resolved-soft text-resolved">Resolved</span>;
  }
  if (report.type === "lost") {
    return <span className="tag bg-lost-soft text-lost">Lost</span>;
  }
  return <span className="tag bg-found-soft text-found">Found</span>;
}
