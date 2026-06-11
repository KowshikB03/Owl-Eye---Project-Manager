import { useState } from "react";
import Modal from "./Modal";
import { ROLES } from "../data/seedData";

const ROLE_COLOR = {
  Founders: "var(--amber)",
  Tech: "var(--teal)",
  Marketing: "var(--rose)",
  Funding: "var(--green)",
  "Paper Contributors": "var(--violet)",
  Patent: "#e8c07d",
};

const blank = { name: "", role: "Founders", email: "", phone: "", notes: "" };

export default function Team({ data, setData }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);

  const open = (m) => {
    setEditing({ id: m?.id ?? null });
    setForm(m ? { ...m } : { ...blank });
  };

  const save = () => {
    if (!form.name.trim()) return;
    setData((d) => {
      const team = [...d.team];
      if (editing.id) {
        const i = team.findIndex((x) => x.id === editing.id);
        team[i] = { ...team[i], ...form };
      } else {
        team.push({ ...form, id: "t" + Date.now() });
      }
      return { ...d, team };
    });
    setEditing(null);
  };

  const remove = (id) => setData((d) => ({ ...d, team: d.team.filter((x) => x.id !== id) }));

  // Group members by role. Show roles in the canonical ROLES order first,
  // then any other roles that exist in the data.
  const present = [...new Set(data.team.map((m) => m.role))];
  const orderedRoles = [
    ...ROLES.filter((r) => present.includes(r)),
    ...present.filter((r) => !ROLES.includes(r)),
  ];

  return (
    <div className="stage">
      <div className="stage-head">
        <h2>Team Members</h2>
        <span className="sub">{data.team.length} people</span>
        <span className="spacer" />
        <button className="btn primary" onClick={() => open(null)}>+ Add member</button>
      </div>

      {orderedRoles.map((role) => {
        const members = data.team.filter((m) => m.role === role);
        const color = ROLE_COLOR[role] || "var(--amber)";
        return (
          <section className="role-group" key={role}>
            <div className="role-heading">
              <span className="role-dot" style={{ background: color }} />
              <span className="role-name" style={{ color }}>{role}</span>
              <span className="role-count">{members.length}</span>
            </div>

            <div className="team-grid">
              {members.map((m) => (
                <div className="member" key={m.id}>
                  <div className="top">
                    <div className="avatar" style={{ background: color }}>
                      {m.name.trim().charAt(0).toUpperCase() || "?"}
                    </div>
                    <div>
                      <div className="mname">{m.name}</div>
                      <div className="mrole" style={{ color }}>{m.role}</div>
                    </div>
                  </div>
                  {m.email && <div className="det"><span className="k">Email</span><span>{m.email}</span></div>}
                  {m.phone && <div className="det"><span className="k">Phone</span><span>{m.phone}</span></div>}
                  {m.notes && <div className="det"><span className="k">Notes</span><span>{m.notes}</span></div>}
                  <div className="actions">
                    <button className="btn tiny ghost" onClick={() => open(m)}>Edit</button>
                    <button className="btn tiny ghost danger" onClick={() => remove(m.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {editing && (
        <Modal title={editing.id ? "Edit member" : "New member"} onClose={() => setEditing(null)}>
          <div className="grid2">
            <div className="field">
              <label className="lbl">Name</label>
              <input className="fld" value={form.name} autoFocus
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label className="lbl">Role</label>
              <select className="fld" value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <div className="grid2">
            <div className="field">
              <label className="lbl">Email</label>
              <input className="fld" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
              <label className="lbl">Phone</label>
              <input className="fld" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="lbl">Notes</label>
            <input className="fld" value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })} />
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