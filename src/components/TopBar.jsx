import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BackIcon, DownloadIcon, MoonIcon, SunIcon } from './Icons.jsx';
import { profile } from '../data.js';

const nav = [
  ['Work', 'work'],
  ['Skills', 'skills'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
];

// Which section is being read: the last one whose top has passed 35% of the viewport.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      if (!enabled) return;

      const line = window.innerHeight * 0.35;
      let current = null;
      for (const [, id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.scrollY >= max - 2) current = nav[nav.length - 1][1];
      setActive(current ?? nav[0][1]);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled]);

  return { active: enabled ? active : null, progress };
}

export default function TopBar({ theme, onToggleTheme }) {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const { active, progress } = useActiveSection(onHome);

  const navRef = useRef(null);
  const [pill, setPill] = useState(null);

  // Slide the highlight under the active link.
  useLayoutEffect(() => {
    const place = () => {
      const link = active && navRef.current?.querySelector(`[data-id="${active}"]`);
      setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        {onHome ? (
          <Link to="/" className="topbar__brand">
            <span className="topbar__mark">VS</span>
            <span>
              {profile.name}
              <span className="topbar__role">{profile.role}</span>
            </span>
          </Link>
        ) : (
          <Link to="/" className="topbar__back">
            <BackIcon /> Back to portfolio
          </Link>
        )}

        <nav className="topbar__nav" aria-label="Primary" ref={navRef}>
          <span
            className="topbar__pill"
            aria-hidden="true"
            style={pill ? { transform: `translateX(${pill.left}px)`, width: pill.width, opacity: 1 } : { opacity: 0 }}
          />
          {nav.map(([label, id]) => (
            <Link
              key={id}
              to={`/#${id}`}
              data-id={id}
              className={active === id ? 'is-active' : undefined}
              aria-current={active === id ? 'true' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="topbar__actions">
          <button
            className="round-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="btn btn--primary btn--sm" href={profile.resume} download>
            <DownloadIcon width={16} height={16} /> Resume
          </a>
        </div>
      </div>
      <div className="topbar__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
