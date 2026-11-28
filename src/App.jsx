import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import StatsBar from "./components/StatsBar.jsx";
import Filters from "./components/Filters.jsx";
import ReportList from "./components/ReportList.jsx";
import Modal from "./components/Modal.jsx";
import ReportForm from "./components/ReportForm.jsx";
import ReportDetails from "./components/ReportDetails.jsx";
import { STORAGE_KEY, THEME_KEY } from "./constants.js";

function loadReports() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) return [];

    const parsed = JSON.parse(savedData);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDarkMode() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
}

function matchesStatus(report, status) {
  if (status === "all") return true;
  if (status === "resolved") return report.status === "resolved";
  return report.type === status && report.status === "open";
}

export default function App() {
  const [reports, setReports] = useState(loadReports);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [formType, setFormType] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [darkMode, setDarkMode] = useState(loadDarkMode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
  }, [darkMode]);

  const selectedReport = reports.find((report) => report.id === selectedId);

  const searchText = search.trim().toLowerCase();
  const hasFilters = searchText !== "" || category !== "all" || status !== "all";

  const visibleReports = reports
    .filter((report) => report.name.toLowerCase().includes(searchText))
    .filter((report) => category === "all" || report.category === category)
    .filter((report) => matchesStatus(report, status))
    .sort((a, b) => b.createdAt - a.createdAt);

  function addReport(formData) {
    const newReport = {
      ...formData,
      id: Date.now().toString(),
      status: "open",
      createdAt: Date.now(),
    };

    setReports((currentReports) => [newReport, ...currentReports]);
    setFormType(null);
    setSelectedId(newReport.id);
  }

  function markResolved(id) {
    setReports((currentReports) =>
      currentReports.map((report) =>
        report.id === id ? { ...report, status: "resolved", resolvedAt: Date.now() } : report,
      ),
    );
  }

  function deleteReport(id) {
    setReports((currentReports) => currentReports.filter((report) => report.id !== id));
    setSelectedId(null);
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setStatus("all");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        onReport={setFormType}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((currentMode) => !currentMode)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-5">
          <h1 className="text-xl font-semibold tracking-tight">Lost & found reports</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Everything reported in your community, newest first.
          </p>
        </div>

        <StatsBar reports={reports} />

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[15rem_1fr]">
          <Filters
            search={search}
            category={category}
            status={status}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
            onStatusChange={setStatus}
          />
          <ReportList
            reports={visibleReports}
            totalCount={reports.length}
            hasFilters={hasFilters}
            onSelect={setSelectedId}
            onClearFilters={clearFilters}
            onReport={setFormType}
          />
        </div>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-ink-soft sm:px-6">
          FindIt saves reports in this browser only. Clearing browser data removes them.
        </p>
      </footer>

      {formType && (
        <Modal
          title={formType === "lost" ? "Report a lost item" : "Report a found item"}
          onClose={() => setFormType(null)}
        >
          <ReportForm
            initialType={formType}
            onSubmit={addReport}
            onCancel={() => setFormType(null)}
          />
        </Modal>
      )}

      {selectedReport && (
        <Modal title="Report details" onClose={() => setSelectedId(null)}>
          <ReportDetails
            report={selectedReport}
            reports={reports}
            onResolve={markResolved}
            onDelete={deleteReport}
            onSelect={setSelectedId}
          />
        </Modal>
      )}
    </div>
  );
}
