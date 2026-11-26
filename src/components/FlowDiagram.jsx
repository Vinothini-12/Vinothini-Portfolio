// Borrow request state machine, drawn from docs/DATABASE.md.
const W = 124;
const H = 46;

function Node({ x, y, label, tone = '', w = W }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={H} rx="12" className={`dg-node ${tone}`} />
      <text x={x + w / 2} y={y + H / 2 + 5} textAnchor="middle" className="dg-label">
        {label}
      </text>
    </g>
  );
}

function Edge({ d, label, lx, ly, anchor = 'middle' }) {
  return (
    <g>
      <path d={d} className="dg-edge" markerEnd="url(#dg-arrow)" />
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} className="dg-edge-label">
          {label}
        </text>
      )}
    </g>
  );
}

export default function FlowDiagram() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 780 270" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">Borrow request lifecycle</title>
        <desc id="flow-desc">
          A request starts pending. The owner approves or rejects it. Approved becomes borrowed at handover, then
          returned. A borrowed item past its end date can be reported not returned, and later marked returned.
          Approved and borrowed requests block the item’s calendar.
        </desc>
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 10 5 0 10z" className="dg-arrowhead" />
          </marker>
        </defs>

        {/* calendar-blocking bracket */}
        <path d="M230 66 V56 H564 V66" className="dg-bracket" />
        <text x="397" y="44" textAnchor="middle" className="dg-note">
          these two block the item’s calendar
        </text>

        <Node x={20} y={86} label="pending" />
        <Node x={230} y={86} label="approved" tone="is-accent" />
        <Node x={440} y={86} label="borrowed" tone="is-accent" />
        <Node x={644} y={86} label="returned" tone="is-done" />
        <Node x={20} y={204} label="rejected" tone="is-muted" />
        <Node x={430} y={204} label="not returned" tone="is-warn" w={144} />

        <Edge d="M144 109 H226" label="approve" lx={187} ly={101} />
        <Edge d="M354 109 H436" label="hand over" lx={397} ly={101} />
        <Edge d="M564 109 H640" label="return" lx={604} ly={101} />
        <Edge d="M82 132 V200" label="reject" lx={92} ly={170} anchor="start" />
        <Edge d="M502 132 V200" label="past end date" lx={512} ly={170} anchor="start" />
        <Edge d="M574 227 H706 V136" label="came back late" lx={640} ly={250} />
      </svg>
    </div>
  );
}
