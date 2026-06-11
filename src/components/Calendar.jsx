import { useState } from "react";
import Modal from "./Modal";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function Calendar({ data, setData }) {
  const now = new Date();
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [editing, setEditing] = useState(null); // { dateKey, id }
  const [form, setForm] = useState({ event: "", attendedBy: "" });

  const events = (data.calendar && data.calendar.events) || [];

  const first = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];

  const keyFor = (d) => `${view.y}-${String(view.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const isToday = (d) =>
    d === now.getDate() && view.m === now.getMonth() && view.y === now.getFullYear();
  const eventsOn = (d) => events.filter((e) => e.dateKey === keyFor(d));

  const shift = (n) => {
    let m = view.m + n, y = view.y;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setView({ y, m });
  };

  const openNew = (d) => {
    setEditing({ dateKey: keyFor(d), id: null });
    setForm({ event: "", attendedBy: "" });
  };
  const openEdit = (e) => {
    setEditing({ dateKey: e.dateKey, id: e.id });
    setForm({ event: e.event, attendedBy: e.attendedBy });
  };

  const save = () => {
    if (!form.event.trim()) return;
    setData((d) => {
      const list = [...((d.calendar && d.calendar.events) || [])];
      if (editing.id) {
        const i = list.findIndex((x) => x.id === editing.id);
        list[i] = { ...list[i], ...form };
      } else {
        list.push({ id: "e" + Date.now(), dateKey: editing.dateKey, ...form });
      }
      return { ...d, calendar: { ...d.calendar, events: list } };
    });
    setEditing(null);
  };

  const remove = () => {
    setData((d) => {
      const list = ((d.calendar && d.calendar.events) || []).filter((x) => x.id !== editing.id);
      return { ...d, calendar: { ...d.calendar, events: list } };
    });
    setEditing(null);
  };

  const prettyDate = (k) => {
    if (!k) return "";
    const [y, m, dd] = k.split("-").map(Number);
    return `${MONTHS[m - 1]} ${dd}, ${y}`;
  };

  return (
    <div className="stage">
      <div className="stage-head">
        <h2>Calendar</h2>
        <span className="sub">Hover a day and tap + to add an event</span>
      </div>

      <div className="cal-wrap">
        <div className="cal-toolbar">
          <button className="btn ghost tiny" onClick={() => shift(-1)}>‹ Prev</button>
          <span className="mlabel">{MONTHS[view.m]} {view.y}</span>
          <button className="btn ghost tiny" onClick={() => shift(1)}>Next ›</button>
          <button className="btn ghost tiny" onClick={() => setView({ y: now.getFullYear(), m: now.getMonth() })}>Today</button>
        </div>

        <div>
          <div className="cal-grid" style={{ marginBottom: 6 }}>
            {DOW.map((d) => <div className="cal-dow" key={d}>{d}</div>)}
          </div>
          <div className="cal-grid">
            {cells.map((d, i) =>
              d === null
                ? <div className="cal-cell blank" key={"b" + i} />
                : (
                  <div className={`cal-cell ${isToday(d) ? "today" : ""}`} key={d}>
                    <div className="cal-cell-top">
                      <span className="dnum">{d}</span>
                      <button className="cal-add" title="Add event" onClick={() => openNew(d)}>+</button>
                    </div>
                    <div className="cal-events">
                      {eventsOn(d).map((e) => (
                        <button className="cal-event" key={e.id} onClick={() => openEdit(e)} title={e.attendedBy ? `Attended by ${e.attendedBy}` : ""}>
                          {e.event}
                        </button>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit event" : `New event — ${prettyDate(editing.dateKey)}`} onClose={() => setEditing(null)}>
          <div className="field">
            <label className="lbl">Event</label>
            <input className="fld" value={form.event} autoFocus
              onChange={(e) => setForm({ ...form, event: e.target.value })} />
          </div>
          <div className="field">
            <label className="lbl">Attended by</label>
            <input className="fld" value={form.attendedBy}
              onChange={(e) => setForm({ ...form, attendedBy: e.target.value })} />
          </div>
          <div className="modal-actions">
            {editing.id && <button className="btn ghost danger" onClick={remove} style={{ marginRight: "auto" }}>Delete</button>}
            <button className="btn ghost" onClick={() => setEditing(null)}>Cancel</button>
            <button className="btn primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </div>
  );
}