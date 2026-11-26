// Two approvals hit the server at the same moment. The row lock makes the second wait,
// so it sees the first one's approval and fails with 409 instead of double-booking.
function Step({ x, w, y, label, tone = '' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="40" rx="10" className={`rc-step ${tone}`} />
      <text x={x + w / 2} y={y + 25} textAnchor="middle" className="rc-label">
        {label}
      </text>
    </g>
  );
}

export default function RaceDiagram() {
  const a = 54;
  const b = 144;
  return (
    <div className="diagram">
      <svg viewBox="0 0 760 236" role="img" aria-labelledby="race-title race-desc">
        <title id="race-title">Two concurrent approvals</title>
        <desc id="race-desc">
          Approval A begins, locks the item row, finds no overlap, approves and commits with 200. Approval B begins
          at the same time but waits for the lock. When it gets the lock it finds A’s booking and rolls back with 409.
        </desc>

        <text x="0" y={a + 18} className="rc-lane">Approve Ben</text>
        <text x="0" y={a + 34} className="rc-sub">28 – 30 Nov</text>
        <text x="0" y={b + 18} className="rc-lane">Approve Chen</text>
        <text x="0" y={b + 34} className="rc-sub">29 Nov – 1 Dec</text>

        <Step x={140} w={52} y={a} label="BEGIN" />
        <Step x={196} w={90} y={a} label="lock item ✓" tone="is-accent" />
        <Step x={290} w={90} y={a} label="no overlap" />
        <Step x={384} w={114} y={a} label="approve · commit" />
        <Step x={512} w={58} y={a} label="200" tone="is-ok" />

        <Step x={140} w={52} y={b} label="BEGIN" />
        <rect x="196" y={b} width="302" height="40" rx="10" className="rc-wait" />
        <text x="347" y={b + 25} textAnchor="middle" className="rc-label rc-label--muted">
          waiting for the row lock…
        </text>
        <Step x={512} w={66} y={b} label="lock ✓" tone="is-accent" />
        <Step x={582} w={110} y={b} label="overlap found" />
        <Step x={696} w={58} y={b} label="409" tone="is-bad" />

        <path d="M505 30 V216" className="rc-release" />
        <text x="505" y="22" textAnchor="middle" className="rc-note">
          lock released on commit
        </text>
        <path d="M140 228 H754" className="rc-axis" markerEnd="url(#rc-arrow)" />
        <defs>
          <marker id="rc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 10 5 0 10z" className="dg-arrowhead" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
