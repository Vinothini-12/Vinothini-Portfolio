import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Code from '../components/Code.jsx';
import FlowDiagram from '../components/FlowDiagram.jsx';
import RaceDiagram from '../components/RaceDiagram.jsx';
import TestRun from '../components/TestRun.jsx';
import { ArrowIcon, CloseIcon, GitHubIcon } from '../components/Icons.jsx';
import {
  decisions,
  meta,
  next,
  overlapCode,
  repo,
  shots,
  testSections,
  transactionCode,
} from '../work/borrowbuddy.js';

const order = (i) => ({ '--i': i });

function Gallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const shot = shots[active];

  useEffect(() => {
    const d = dialog.current;
    const close = (e) => e.target === d && d.close();
    d?.addEventListener('click', close);
    return () => d?.removeEventListener('click', close);
  }, []);

  return (
    <>
      <button className={`gallery__main ${shot.tall ? 'is-tall' : ''}`} onClick={() => dialog.current?.showModal()}>
        <img src={shot.src} alt={shot.alt} />
        <span className="gallery__zoom">Click to enlarge</span>
      </button>
      <p className="gallery__caption">{shot.caption}</p>
      <div className="gallery__thumbs" role="tablist" aria-label="Screenshots">
        {shots.map((s, i) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={i === active}
            className={`gallery__thumb ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <img src={s.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={shot.alt}>
        <button className="round-btn lightbox__close" onClick={() => dialog.current?.close()} aria-label="Close">
          <CloseIcon />
        </button>
        <img src={shot.src} alt={shot.alt} />
      </dialog>
    </>
  );
}

function CodeTabs() {
  const tabs = [
    { id: 'tx', label: 'The transaction', code: transactionCode },
    { id: 'q', label: 'The overlap query', code: overlapCode },
  ];
  const [tab, setTab] = useState('tx');
  const current = tabs.find((t) => t.id === tab);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Code">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`tab ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Code code={current.code} label={tab === 'tx' ? 'server/src/routes/requests.js' : 'server/src/routes/requests.js · hasOverlap'} />
    </>
  );
}

export default function BorrowBuddy() {
  const max = Math.max(...testSections.map((s) => s.count));
  return (
    <div className="wrap">
      <div className="bento bento--case">
        {/* Header */}
        <header className="tile tile--casehead" style={order(0)}>
          <p className="kicker">Case study · Personal project</p>
          <h1 className="display">BorrowBuddy</h1>
          <p className="lead">
            Neighbours lend each other drills, bikes and tents instead of buying them. The tricky part: making sure two
            people can never book the same item for the same day, even when they click at the exact same moment.
          </p>
          <div className="btn-row">
            <a className="btn btn--accent" href={repo} target="_blank" rel="noreferrer">
              <GitHubIcon /> View the code
            </a>
            <a className="btn btn--ghost" href="#problem">
              Jump to the hard part <ArrowIcon />
            </a>
          </div>
        </header>

        <dl className="tile tile--meta" style={order(1)}>
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        {/* Screenshots */}
        <section className="tile tile--gallery" style={order(2)} aria-label="Screenshots">
          <Gallery />
        </section>

        {/* Flow */}
        <section className="tile tile--wide" style={order(3)}>
          <p className="kicker">01 · How borrowing works</p>
          <h2 className="tile__title">Every request follows one path</h2>
          <p className="muted measure">
            Only the item’s owner can move a request forward. Anything off this path, like returning something that was
            never handed over, is rejected with <code>409 INVALID_TRANSITION</code>.
          </p>
          <FlowDiagram />
        </section>

        {/* Problem */}
        <section id="problem" className="tile tile--wide tile--problem" style={order(4)}>
          <p className="kicker">02 · The hard part</p>
          <h2 className="tile__title">Preventing double bookings</h2>
          <div className="problem">
            <div className="problem__text">
              <p>
                Ben has the drill booked for <strong>28–30 Nov</strong>. Chen asks for <strong>29 Nov–1 Dec</strong>.
                They share a day, so only one can win. That part is a date comparison. Ranges are inclusive, so even one
                shared day counts as a clash, while back-to-back bookings are fine.
              </p>
              <p>
                The harder case is <strong>timing</strong>. If two approvals reach the server at the same instant, both
                can check “is anything booked?”, both see “no”, and both save. A simple check-then-insert has a race
                condition.
              </p>
            </div>
            <figure className="problem__shot">
              <img src="/work/borrowbuddy/conflict.jpg" alt="Approving Chen's overlapping request shows: Another approved or borrowed request overlaps these dates" />
              <figcaption>What the owner sees when approving Chen</figcaption>
            </figure>
          </div>
        </section>

        {/* Solution */}
        <section className="tile tile--wide" style={order(5)}>
          <p className="kicker">03 · The fix</p>
          <h2 className="tile__title">Lock the item, then check</h2>
          <p className="muted measure">
            Every booking and approval runs in a single transaction that first locks the item’s row with{' '}
            <code>SELECT … FOR UPDATE</code>. A second request for the same item has to wait until the first commits, so
            by the time it checks for overlaps, it sees the booking that just landed.
          </p>
          <RaceDiagram />
          <CodeTabs />
        </section>

        {/* Tests */}
        <section id="tests" className="tile tile--wide tile--tests-case" style={order(6)}>
          <p className="kicker">04 · Proof</p>
          <h2 className="tile__title">134 API tests, all passing</h2>
          <p className="muted measure">
            The suite makes real HTTP calls against the running API: the full borrowing journey, permissions, validation,
            and the race above, fired as two simultaneous approvals.
          </p>
          <div className="tests">
            <TestRun />
            <ul className="bars" aria-label="Tests per area">
              {testSections.map((s) => (
                <li key={s.name}>
                  <span className="bars__name">{s.name}</span>
                  <span className="bars__track">
                    <span className="bars__fill" style={{ width: `${(s.count / max) * 100}%` }} />
                  </span>
                  <span className="bars__count">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Decisions */}
        {decisions.map((d, i) => (
          <section className="tile tile--decision" key={d.title} style={order(7 + i)}>
            <h3>{d.title}</h3>
            <ul className="ticks">
              {d.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}

        {/* Next */}
        <section className="tile tile--wide tile--next" style={order(11)}>
          <p className="kicker">05 · What I’d do next</p>
          <ol className="next">
            {next.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </section>

        <Link to="/" className="tile tile--wide tile--back tile--link" style={order(12)}>
          <span className="muted">Thanks for reading.</span>
          <span className="tile__cta">
            Back to the portfolio <ArrowIcon />
          </span>
        </Link>
      </div>
    </div>
  );
}
