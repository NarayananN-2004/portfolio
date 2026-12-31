import { useEffect, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowDown } from 'react-icons/fi';
import { SocialLinks } from './Contact';
import meadow from '../art/meadow.webp';
import sky from '../art/sky.webp';
import ink from '../art/ink.webp';

function Signature() {
  return (
    <svg className="signature" viewBox="0 0 350 135" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" aria-hidden="true">
      <path pathLength="1" d="M73 44C128 -34 26 20 10 79C-4 128 51 94 85 61L70 95Q89 56 101 56Q103 69 115 66C149 52 116 46 106 73Q95 107 140 69C146 61 154 58 159 62C154 50 123 76 129 91Q133 101 158 67Q145 113 192 59M201 20Q145 128 191 84L211 62Q191 106 222 78L235 63L225 95C257 60 258 45 248 59Q243 73 267 68C298 52 265 48 255 75Q246 104 288 81Q319 69 342 81" />
      <path pathLength="1" d="M149 53Q200 43 248 43M217 46L221 40M40 128Q139 102 293 108" />
    </svg>
  );
}

const covers = [
  { style: 'meadow', image: meadow, label: 'Rolling hills' },
  { style: 'sky', image: sky, label: 'Lavender sky' },
  { style: 'ink', image: ink, label: 'Blue poster' },
];

const titles = ['Web Developer', 'React Developer', 'ECE Student'];

function Role() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!motion) return;
    let timer;
    function cycle() {
      clearInterval(timer);
      if (!motion.matches) timer = setInterval(() => setIndex(i => (i + 1) % titles.length), 3800);
    }
    cycle();
    motion.addEventListener('change', cycle);
    return () => {
      motion.removeEventListener('change', cycle);
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="specialties">
      <span className="changing-title"><span key={index}>{titles[index]}</span></span>
      <svg viewBox="-12 -12 24 24" width="18" height="18" aria-hidden="true">
        {[0, 45, 90, 135].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M0 -11V11" stroke="currentColor" strokeWidth="3.5" />)}
      </svg>
      <span>IoT &amp; Robotics</span>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const cover = covers[index];
  function step(delta) {
    setIndex(i => (i + delta + covers.length) % covers.length);
  }

  return (
    <section id="home" aria-label="Creative portfolio" className={`hero ${cover.style}`}>
      <div className="landscape" aria-hidden="true">
        {covers.map(({ style, image }, i) => (
          <img alt="" key={style} className={index === i ? 'visible' : ''} src={image} fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <div className="hero-type">
        <div className="edition">Portfolio {new Date().getFullYear()}</div>
        <h1 key={cover.style} aria-label="Narayanan N">
          <span className="wordmark" aria-hidden="true">
            {'Narayanan N'.split('').map((letter, i) => <span key={i} style={{ '--index': i }}>{letter}</span>)}
          </span>
          {cover.style === 'ink' && <Signature />}
        </h1>
        <Role />
        <a className="explore" href="#projects">View projects <FiArrowDown /></a>
      </div>
      <div className="frame hero-bottom">
        <SocialLinks compact />
        <a className="discover" aria-label="Scroll to About" href="#about"><span />Scroll to explore</a>
        <div className="art-controls">
          <div aria-live="polite" aria-atomic="true" className="position">
            <span className="sr-only">{cover.label} cover, </span>
            0{index + 1} <span className="track" style={{'--slide': index}} /> <span>03</span>
          </div>
          <button onClick={() => step(-1)} className="circle" aria-label="Previous portfolio cover"><FiArrowLeft /></button>
          <button onClick={() => step(1)} className="circle" aria-label="Next portfolio cover"><FiArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
