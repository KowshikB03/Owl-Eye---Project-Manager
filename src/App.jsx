import { useEffect, useRef, useState } from "react";
import { seedData, loadState, saveState } from "./data/seedData";
import Activities from "./components/Activities";
import Calendar from "./components/Calendar";
import Team from "./components/Team";
import Budget from "./components/Budget";

const TABS = [
  { key: "activities", num: "01", label: "Activities" },
  { key: "calendar", num: "02", label: "Calendar" },
  { key: "team", num: "03", label: "Team Members" },
  { key: "budget", num: "04", label: "Budget" },
];

function OwlCrest() {
  return <img className="crest" src="/logo.png" alt="OWL EYE logo" />;
}

export default function App() {
  const [tab, setTab] = useState("activities");
  const [data, setData] = useState(seedData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const firstLoad = useRef(true);
  const saveTimer = useRef(null);

  // Load from the sheet once on mount
  useEffect(() => {
    let alive = true;
    (async () => {
      const state = await loadState();
      if (alive) { setData(state); setLoading(false); }
    })();
    return () => { alive = false; };
  }, []);

  // Save to the sheet whenever data changes (debounced), but skip the initial load
  useEffect(() => {
    if (loading) return;
    if (firstLoad.current) { firstLoad.current = false; return; }
    setSaving(true);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      await saveState(data);
      setSaving(false);
    }, 700);
    return () => clearTimeout(saveTimer.current);
  }, [data, loading]);

  return (
    <div className="shell">
      <header className="masthead">
        <OwlCrest />
        <div className="wordmark">
          <h1 className="name">OWL<b> EYE</b></h1>
          <span className="tag">Project Manager</span>
        </div>
        <span className="spacer" />
        <span className="sync-state">
          {loading ? "Loading…" : saving ? "Saving…" : "Saved"}
        </span>
      </header>

      <nav className="tabrail">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
            aria-pressed={tab === t.key}
          >
            <span className="pupil" />
            <span className="tnum">{t.num}</span>
            <span className="tlabel">{t.label}</span>
          </button>
        ))}
      </nav>

      {tab === "activities" && <Activities data={data} setData={setData} />}
      {tab === "calendar" && <Calendar data={data} setData={setData} />}
      {tab === "team" && <Team data={data} setData={setData} />}
      {tab === "budget" && <Budget data={data} setData={setData} />}
    </div>
  );
}