// OWL EYE — data layer
// ---------------------------------------------------------------------------
// Data is stored in your Google Sheet via an Apps Script Web App.
// Paste your deployed Web App URL (ends in /exec) below.
// Until you do, the app falls back to the local seed data so it still runs.
// ---------------------------------------------------------------------------

export const API_URL = "https://script.google.com/macros/s/AKfycbxlmPRdfAD_9yed4-JWbFfdhre0l9BtlutiT1wTGhKIX2AlZrlhJntvZnbbwz_z6KvKPw/exec";

export const ROLES = ["Founders", "Tech", "Marketing", "Funding", "Paper Contributors", "Patent"];

// Local fallback (used only if API_URL isn't set yet, or the sheet is empty/unreachable)
export const seedData = {
  activities: {
    COMPLETED: [
      { id: "c1", name: "Test on Human Subjects", assignee: "Kowshik...", date: "4/9/26", priority: "" },
      { id: "c2", name: "Provisional Patent Filing", assignee: "Dana, Pandya, Danesh, Ko...", date: "5/19/26", priority: "" },
      { id: "c3", name: "Paper Submitted", assignee: "–", date: "–", priority: "" },
      { id: "c4", name: "Review Paper - MDPI", assignee: "–", date: "5/19/26", priority: "" },
      { id: "c5", name: "Conference Paper - ICAI", assignee: "–", date: "2 days ago", priority: "" },
    ],
    ONGOING: [
      { id: "o1", name: "Founders", assignee: "Kowshik, Muskan", date: "–", priority: "" },
      { id: "o2", name: "Train Muskan for AI learning", assignee: "Kowshik, Muskan", date: "–", priority: "" },
      { id: "o3", name: "NSF Regional Icorp", assignee: "Kowshik", date: "–", priority: "" },
      { id: "o4", name: "SBIR STTR Fund", assignee: "Chris, Pandya, Kowshik, Danesh", date: "–", priority: "" },
      { id: "o5", name: "Hardware Integration - Initial Discussions", assignee: "Rajesh Patel, Aman Patel, Kowshik, Pandya", date: "–", priority: "" },
      { id: "o6", name: "Paper Submission Awaiting Response", assignee: "Kowshik, Danesh, Harshal, Pandya", date: "–", priority: "" },
      { id: "o7", name: "Review Paper - MDPI", assignee: "–", date: "–", priority: "" },
      { id: "o8", name: "Conference Paper - ICAI", assignee: "–", date: "–", priority: "" },
      { id: "o9", name: "MDPI Special Issue", assignee: "Pandya, Kowshik", date: "–", priority: "" },
      { id: "o10", name: "Medicine Journal Paper", assignee: "Danesh, Kowshik, Pandya", date: "–", priority: "" },
    ],
    NEXT: [
      { id: "n1", name: "Integrate Vertical & Torsional (only X+Y) in App", assignee: "Kowshik, Muskan...", date: "–", priority: "High" },
      { id: "n2", name: "Analyze FDA Doc referred from different team", assignee: "Pandya, Kowshik", date: "–", priority: "High" },
      { id: "n3", name: "NSF National Icorp", assignee: "Kowshik", date: "–", priority: "High" },
      { id: "n4", name: "Possibility for Rotational Component - Torsional AI", assignee: "Kowshik...", date: "–", priority: "Low" },
    ],
    FUTURE: [],
  },
  team: [
    { id: "t1", name: "Kowshik", role: "Founders", email: "", phone: "", notes: "" },
    { id: "t2", name: "Muskan", role: "Founders", email: "", phone: "", notes: "" },
    { id: "t3", name: "Danesh", role: "Tech", email: "", phone: "", notes: "" },
    { id: "t4", name: "Pandya", role: "Tech", email: "", phone: "", notes: "" },
    { id: "t5", name: "Rajesh Patel", role: "Tech", email: "", phone: "", notes: "Hardware Integration" },
    { id: "t6", name: "Aman Patel", role: "Tech", email: "", phone: "", notes: "Hardware Integration" },
    { id: "t7", name: "Chris", role: "Funding", email: "", phone: "", notes: "SBIR STTR" },
    { id: "t8", name: "Dana", role: "Patent", email: "", phone: "", notes: "Provisional Patent" },
    { id: "t9", name: "Harshal", role: "Paper Contributors", email: "", phone: "", notes: "" },
  ],
  budget: [
    { id: "b1", category: "Employment", pct: 30 },
    { id: "b2", category: "Logistics (Licensing, IRB, Private Patent)", pct: 30 },
    { id: "b3", category: "Resources", pct: 10 },
    { id: "b4", category: "Travel & Reachouts", pct: 10 },
    { id: "b5", category: "Reserve", pct: 20 },
  ],
  calendar: { events: [] },
};

const isConfigured = () => API_URL && !API_URL.startsWith("PASTE_");

// Load state from the sheet. Falls back to seedData if not configured / unreachable.
export async function loadState() {
  if (!isConfigured()) return seedData;
  try {
    const res = await fetch(API_URL, { method: "GET" });
    const data = await res.json();
    return data && data.activities ? data : seedData;
  } catch (e) {
    console.warn("Could not load from sheet, using local data.", e);
    return seedData;
  }
}

// Save state to the sheet. No-op if not configured.
// Uses text/plain to avoid a CORS preflight that Apps Script doesn't answer.
export async function saveState(state) {
  if (!isConfigured()) return;
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(state),
    });
  } catch (e) {
    console.warn("Could not save to sheet.", e);
  }
}