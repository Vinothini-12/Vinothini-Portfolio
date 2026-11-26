import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar.jsx';
import Home from './pages/Home.jsx';
import BorrowBuddy from './pages/BorrowBuddy.jsx';
import NotFound from './pages/NotFound.jsx';
import useTilt from './hooks/useTilt.js';
import { profile } from './data.js';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  useTilt();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <ScrollManager />
      <TopBar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/borrowbuddy" element={<BorrowBuddy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </BrowserRouter>
  );
}
