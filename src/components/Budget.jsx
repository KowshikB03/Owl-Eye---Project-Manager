import { useState } from "react";
import Modal from "./Modal";

const COLORS = ["#f5b942", "#4fd1c5", "#9b8cf0", "#ef6f8e", "#59c98a", "#e8c07d", "#7aa2f7"];

function polar(cx, cy, r, ang) {
  const a = ((ang - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}
function arc(cx, cy, r, start, end) {
  const [x1, y1] = polar(cx, cy, r, end);
  const [x2, y2] = polar(cx, cy, r, start);
  const large = end - start <= 180 ? 0 : 1;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2} L ${cx} ${cy} Z`;
}

export default function Budget({ data, setData }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ category: "", pct: 0 });

  const items = data.budget;
  const total = items.reduce((s, x) => s + Number(x.pct || 0), 0);

  const updatePct = (id, v) =>
    setData((d) => ({
      ...d,
      budget: d.budget.map((x) => (x.id === id ? { ...x, pct: Math.max(0, Number(v) || 0) } : x)),
    }));

  const remove = (id) => setData((d) => ({ ...d, budget: d.budget.filter((x) => x.id !== id) }));

  const add = () => {
    if (!form.category.trim()) return;
    setData((d) => ({ ...d, budget: [...d.budget, { ...form, pct: Number(form.pct) || 0, id: "b" + Date.now() }] }));
    setForm({ category: "", pct: 0 });
    setAdding(false);
  };

  // build slices (scaled so the ring always closes, even if total !== 100)
  const cx = 110, cy = 110, r = 100;
  let cursor = 0;
  const slices = items.map((it, i) => {
    const share = total > 0 ? Number(it.pct) / total : 0;
    const start = cursor * 360;
    cursor += share;
    const end = cursor * 360;
    const mid = (start + end) / 2;
    const [lx, ly] = polar(cx, cy, 77, mid); // label sits in the ring band
    return {
      ...it,
      color: COLORS[i % COLORS.length],
      d: arc(cx, cy, r, start, end || start + 0.0001),
      lx, ly,
      showLabel: share >= 0.05, // hide label on very thin slices
    };
  });

  return (
    <div className="stage">
      <div className="stage-head">
        <h2>Budget Allocation</h2>
        <span className="sub">Percentage split across categories</span>
        <span className="spacer" />
        <button className="btn primary" onClick={() => setAdding(true)}>+ Add category</button>
      </div>

      <div className="budget-wrap">
        <div className="donut-holder">
          <svg viewBox="0 0 220 220" width="100%" style={{ maxWidth: 320 }}>
            {slices.map((s) => (
              <path key={s.id} d={s.d} fill={s.color} stroke="var(--night-2)" strokeWidth="2" />
            ))}
            {slices.map((s) => s.showLabel && (
              <text key={"l" + s.id} x={s.lx} y={s.ly} textAnchor="middle" dominantBaseline="middle"
                fontSize="13" fontWeight="700" fill="#0c1424" fontFamily="Inter, sans-serif">
                {Math.round((Number(s.pct) / (total || 1)) * 100)}%
              </text>
            ))}
            <circle cx={cx} cy={cy} r="54" fill="var(--night-2)" />
            <text x={cx} y={cy - 4} textAnchor="middle" fontSize="13" fill="var(--ink-faint)"
              fontFamily="Inter, sans-serif">Total</text>
            <text x={cx} y={cy + 20} textAnchor="middle" fontSize="26" fill="var(--amber)"
              fontWeight="700" fontFamily="Fraunces, serif">{total}%</text>
          </svg>
        </div>

        <div>
          <div className="legend">
            {slices.map((s) => (
              <div className="lrow" key={s.id}>
                <span className="swatch" style={{ background: s.color }} />
                <span className="lname">{s.category}</span>
                <input
                  className="fld ledit"
                  type="number"
                  value={s.pct}
                  onChange={(e) => updatePct(s.id, e.target.value)}
                />
                <span className="lpct">%</span>
                <button className="btn tiny ghost danger" onClick={() => remove(s.id)}>✕</button>
              </div>
            ))}
          </div>
          <div className={`budget-total ${total !== 100 ? "bad" : ""}`}>
            {total === 100 ? "Allocation sums to 100%." : `Allocation currently sums to ${total}% (chart scales proportionally).`}
          </div>
        </div>
      </div>

      {adding && (
        <Modal title="New category" onClose={() => setAdding(false)}>
          <div className="field">
            <label className="lbl">Category</label>
            <input className="fld" value={form.category} autoFocus
              onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div className="field">
            <label className="lbl">Allocation %</label>
            <input className="fld" type="number" value={form.pct}
              onChange={(e) => setForm({ ...form, pct: e.target.value })} />
          </div>
          <div className="modal-actions">
            <button className="btn ghost" onClick={() => setAdding(false)}>Cancel</button>
            <button className="btn primary" onClick={add}>Add</button>
          </div>
        </Modal>
      )}
    </div>
  );
}