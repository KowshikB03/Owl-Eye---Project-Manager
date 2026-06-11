import { useState } from "react";
import Modal from "./Modal";

const GROUPS = [
  { key: "COMPLETED", title: "COMPLETED", cls: "completed" },
  { key: "ONGOING", title: "ONGOING", cls: "ongoing" },
  { key: "NEXT", title: "NEXT TASKS", cls: "next" },
  { key: "FUTURE", title: "FUTURE", cls: "future" },
];

const blank = { name: "", assignee: "", date: "–", priority: "" };

function PriorityFlag({ value }) {
  if (!value) return <span className="pri none">⚐</span>;
  const v = value.toLowerCase();
  const cls = v === "urgent" ? "urgent" : v === "high" ? "high" : v === "normal" ? "normal" : "low";
  return <span className={`pri ${cls}`}>⚑ {value}</span>;
}

export default function Activities({ data, setData }) {
  const [editing, setEditing] = useState(null); // { col, id }
  const [form, setForm] = useState(blank);

  const open = (col, item) => {
    setEditing({ col, id: item?.id ?? null });
    setForm(item ? { name: item.name, assignee: item.assignee, date: item.date, priority: item.priority || "" } : { ...blank });
  };

  const save = () => {
    if (!form.name.trim()) return;
    setData((d) => {
      const acts = { ...d.activities };
      const list = [...acts[editing.col]];
      if (editing.id) {
        const i = list.findIndex((x) => x.id === editing.id);
        list[i] = { ...list[i], ...form };
      } else {
        list.push({ ...form, id: "a" + Date.now() });
      }
      acts[editing.col] = list;
      return { ...d, activities: acts };
    });
    setEditing(null);
  };

  return (
    <div className="stage">
      <div className="stage-head">
        <h2>Activities</h2>
        <span className="sub">Project steps grouped by status</span>
      </div>

      <div className="act-tables">
        {GROUPS.map((g) => {
          const list = data.activities[g.key] || [];
          return (
            <section className={`act-group grp-${g.cls}`} key={g.key}>
              <div className="group-pill-row">
                <span className={`group-pill ${g.cls}`}>{g.title}</span>
                <span className="group-count">{list.length}</span>
              </div>

              <div className="act-table-scroll">
              <table className="act-table">
                <thead>
                  <tr>
                    <th className="t-name">Name</th>
                    <th className="t-assignee">Assignee</th>
                    <th className="t-date">Completed Date</th>
                    <th className="t-pri">Priority</th>
                    <th className="t-edit"></th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 && (
                    <tr><td colSpan={5} className="t-empty">No tasks in this group yet.</td></tr>
                  )}
                  {list.map((item) => (
                    <tr key={item.id}>
                      <td className="t-name">
                        <span className="bullet" />
                        <span className="t-text">{item.name}</span>
                      </td>
                      <td className="t-assignee">{item.assignee || "–"}</td>
                      <td className="t-date">{item.date || "–"}</td>
                      <td className="t-pri"><PriorityFlag value={item.priority} /></td>
                      <td className="t-edit">
                        <button className="btn tiny ghost" onClick={() => open(g.key, item)}>Edit</button>
                      </td>
                    </tr>
                  ))}
                  <tr className="add-row">
                    <td colSpan={5}>
                      <button className="add-task" onClick={() => open(g.key, null)}>+ Add Task</button>
                    </td>
                  </tr>
                </tbody>
              </table>
              </div>
            </section>
          );
        })}
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit task" : "New task"} onClose={() => setEditing(null)}>
          <div className="field">
            <label className="lbl">Task name</label>
            <input className="fld" value={form.name} autoFocus
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid2">
            <div className="field">
              <label className="lbl">Assignee(s)</label>
              <input className="fld" value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })} />
            </div>
            <div className="field">
              <label className="lbl">Completed Date</label>
              <input className="fld" value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="lbl">Priority</label>
            <select className="fld" value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="">None</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="modal-actions">
            <button className="btn ghost" onClick={() => setEditing(null)}>Cancel</button>
            <button className="btn primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </div>
  );
}