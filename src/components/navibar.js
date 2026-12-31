import { useState, useEffect } from 'react';
import { FiArrowUpRight, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import resumePdf from '../227004067_NARAYANAN.N.pdf';
import './navibar.css';

const sections = ['home', 'about', 'projects', 'contact'];

export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Narayanan N, back to home">
      <svg viewBox="0 0 77 35" fill="currentColor" aria-hidden="true">
        <path d="M0 34 7 1h11l8 18L30 1h11l8 18L53 1h11l-7 33H46l-8-18-4 18H23l-8-18-4 18Z" />
        <circle cx="69" cy="28" r="6" fill="var(--accent)" />
      </svg>
    </a>
  );
}

export default function Navibar() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    const nodes = sections.map(id => document.getElementById(id));
    function updateActive() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
      const current = nodes.filter(node => node.getBoundingClientRect().top <= window.innerHeight * 0.35).pop();
      setActive(atEnd ? 'contact' : current?.id || 'home');
    }
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header className="masthead" onKeyDown={event => event.key === 'Escape' && setOpen(false)}>
      <div className="frame nav-content" onClick={event => {
        if (event.target.closest('a')) setOpen(false);
      }}>
        <Logo />
        <nav className={open ? 'shown' : ''} id="navigation" aria-label="Main">
          {sections.map(id => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              <span className="roll" data-label={id}>{id}</span>
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon" aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={() => setDark(!dark)}>
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a className="pill" href={resumePdf} download="Narayanan-N-Resume.pdf">
            <span className="roll" data-label="Resume">Resume</span> <FiArrowUpRight />
          </a>
          <button className="icon menu" aria-label="Toggle navigation" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
