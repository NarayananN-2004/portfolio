import { useEffect, useRef, useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { SocialLinks } from './Contact';
import portrait from '../art/narayanan.webp';
import chip from '../art/chip.webp';
import sunset from '../art/sunset.webp';

function Signature() {
  return (
    <svg className="signature" viewBox="0 0 350 135" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" aria-hidden="true">
      <path pathLength="1" d="M73 44C128 -34 26 20 10 79C-4 128 51 94 85 61L70 95Q89 56 101 56Q103 69 115 66C149 52 116 46 106 73Q95 107 140 69C146 61 154 58 159 62C154 50 123 76 129 91Q133 101 158 67Q145 113 192 59M201 20Q145 128 191 84L211 62Q191 106 222 78L235 63L225 95C257 60 258 45 248 59Q243 73 267 68C298 52 265 48 255 75Q246 104 288 81Q319 69 342 81" />
      <path pathLength="1" d="M149 53Q200 43 248 43M217 46L221 40M40 128Q139 102 293 108" />
    </svg>
  );
}

function Globe() {
  return (
    <svg className="globe" viewBox="-60 -60 120 120" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle r="54" />
      {[14, 27, 38, 47, 52].map(rx => <ellipse key={rx} rx={rx} ry="54" />)}
      {[-49,-41,-29,-15,0,15,29,41,49].map(y => {
        const x = Math.sqrt(54 ** 2 - y ** 2);
        return <path key={y} d={`M${-x} ${y}h${2 * x}`} />;
      })}
      <path d="M0 -54V54" />
    </svg>
  );
}

function Sticker() {
  const edges = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 20) * Math.PI;
    const r = i % 2 ? 42 : 50;
    return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`;
  });
  return (
    <svg className="sticker" viewBox="0 0 100 100">
      <polygon points={edges.join(' ')} fill="var(--accent)" />
      <g fill="#141412">
        <ellipse cx="41" cy="39" rx="3.2" ry="9" />
        <ellipse cx="59" cy="39" rx="3.2" ry="9" />
        <path d="M26 53C30 79 70 79 74 53M22 55l8-3m40 0 8 3" fill="none" stroke="#141412" strokeWidth="3.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Gallery() {
  return (
    <div className="fan" aria-hidden="true">
      <div className="print circuit"><img alt="" src={chip} /></div>
      <div className="print orange">
        <span>&lt;/&gt;</span><Globe /><span>WWW</span>
      </div>
      <div className="print portrait"><img alt="" src={portrait} /><Sticker /></div>
      <div className="print paper">
        <svg className="spark" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0Q12 12 24 12Q12 12 12 24Q12 12 0 12Q12 12 12 0" /></svg>
        <svg viewBox="-50 -50 100 100" fill="currentColor">
          {Array.from({length: 6}, (_, i) => <rect key={i} x="-6" y="-49" width="12" height="98" transform={`rotate(${i * 30})`} />)}
        </svg>
        <div className="barcode" />
      </div>
      <div className="print sun"><img alt="" src={sunset} /></div>
    </div>
  );
}

const roles = ['Web Developer', 'ECE Student', 'IoT Developer', 'Robotics Enthusiast'];

function Roles() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!motion) return;
    let timer;
    function cycle() {
      clearInterval(timer);
      if (!motion.matches) timer = setInterval(() => setRole(i => (i + 1) % roles.length), 3100);
    }
    cycle();
    motion.addEventListener('change', cycle);
    return () => {
      motion.removeEventListener('change', cycle);
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="role" key={role} aria-label={roles[role]}>
      {roles[role].split('').map((letter, i) => <span aria-hidden="true" style={{'--index': i}} key={i}>{letter}</span>)}
    </div>
  );
}

export default function Hero() {
  const poster = useRef(null);
  useEffect(() => {
    const node = poster.current;
    function parallax() {
      if (window.scrollY <= window.innerHeight * 1.4) {
        node.style.setProperty('--scroll', Math.min(window.scrollY / window.innerHeight, 1));
      }
    }
    parallax();
    window.addEventListener('scroll', parallax, { passive: true });
    return () => window.removeEventListener('scroll', parallax);
  }, []);

  return (
    <section id="home" className="frame">
      <div ref={poster} className="poster">
        <div className="headline">
          <h1 aria-label="Creative portfolio">
            {'PORTFOLIO'.split('').map((letter, i) => (
              <span aria-hidden="true" key={i} style={{'--index': i}}>{letter}</span>
            ))}
          </h1>
          <Signature />
        </div>
        <Gallery />
      </div>
      <div className="hero-bottom">
        <SocialLinks compact />
        <div className="identity">
          <p>Narayanan N<span>.</span></p>
          <Roles />
        </div>
        <a className="direction" href="#about">Scroll down <span className="circle"><FiArrowDown /></span></a>
      </div>
    </section>
  );
}
