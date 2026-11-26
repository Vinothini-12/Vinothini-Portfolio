import { useEffect, useRef, useState } from 'react';
import { testLines } from '../work/borrowbuddy.js';

// Replays real lines from the smoke test run once the terminal scrolls into view.
export default function TestRun() {
  const ref = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const total = testLines.length + 1;
  const [shown, setShown] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce || !ref.current) return undefined;
    let timer;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let n = 0;
        timer = setInterval(() => {
          n += 1;
          setShown(n);
          if (n >= total) clearInterval(timer);
        }, 170);
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [reduce, total]);

  return (
    <div className="term" ref={ref}>
      <div className="term__bar">
        <span />
        <span />
        <span />
        <em>server — npm run smoke</em>
      </div>
      <pre className="term__body" aria-label="Excerpt of the BorrowBuddy API test run, ending in 134 passed, 0 failed">
        <span className="term__prompt">$ npm run smoke</span>
        {'\n'}
        {testLines.slice(0, shown).map((l, i) =>
          l.t === 'h' ? (
            <span key={i} className="term__h">
              {'\n'}
              {l.s}
              {'\n'}
            </span>
          ) : (
            <span key={i} className={l.hl ? 'term__hl' : undefined}>
              {'  '}
              <span className="term__ok">ok</span>
              {'   '}
              {l.s}
              {'\n'}
            </span>
          )
        )}
        {shown >= total && (
          <span className="term__sum">
            {'\n'}
            <span className="term__ok">134 passed</span>, 0 failed
          </span>
        )}
        {shown < total && <span className="term__cursor">▍</span>}
      </pre>
    </div>
  );
}
