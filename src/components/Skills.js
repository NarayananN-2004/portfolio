import { useEffect, useRef, useState } from 'react';
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiCode, FiCpu, FiWifi } from 'react-icons/fi';
import { SiArduino, SiEspressif, SiReact, SiStmicroelectronics } from 'react-icons/si';
import { FaRobot } from 'react-icons/fa';
import './Skills.css';

const files = [
  { name: 'React', Icon: SiReact, color: '#087eaf', text: 'I build responsive interfaces, connect APIs and manage state across interactive web apps.' },
  { name: 'Embedded Systems', Icon: FiCpu, color: '#6b45c1', text: 'I program microcontrollers to read sensors and control hardware in real time.' },
  { name: 'IoT', Icon: FiWifi, color: '#007e66', text: 'I connect devices to the cloud and turn live sensor readings into dashboards and alerts.' },
  { name: 'Robotics', Icon: FaRobot, color: '#b54724', text: 'I bring motors, sensors and software together in projects like my voice-controlled car.' },
  { name: 'ESP32', Icon: SiEspressif, color: '#c73449', text: 'I use ESP32 boards for wireless monitoring, camera projects and a desktop robot with animated expressions.' },
  { name: 'Arduino', Icon: SiArduino, color: '#007f86', text: 'I prototype circuits on the Arduino Uno and test how sensors and actuators work together.' },
  { name: 'STM32', Icon: SiStmicroelectronics, color: '#2853a3', text: 'I work with STM32 microcontrollers to interface with hardware and develop embedded applications.' },
];

const last = files.length - 1;
const number = index => String(index + 1).padStart(2, '0');

export function SkillsMarquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1].map(copy => (
        <div key={copy}>{files.map(({ name }) => <span key={name}>{name}</span>)}</div>
      ))}
    </div>
  );
}

function Folder({ active }) {
  return (
    <div className="folder" aria-hidden="true">
      <div className="folder-back" />
      {files.map(({ name, Icon, color }, i) => {
        const offset = (i - active + files.length) % files.length;
        const position = { 0: 'current', 1: 'right', [last]: 'left' }[offset] || 'stored';
        return (
          <div key={name} className={`skill-file ${position}`} style={{ '--file-color': color }}>
            <Icon />
            <strong>{name}</strong>
            <span />
          </div>
        );
      })}
      <div className="folder-glass">
        <svg viewBox="0 0 500 320" preserveAspectRatio="none">
          <defs>
            <path id="pocket" d="M22 2 H130 Q144 2 151 14 L179 55 Q185 65 200 65 H478 Q498 65 498 85 V298 Q498 318 478 318 H22 Q2 318 2 298 V22 Q2 2 22 2Z" />
            <clipPath id="pocket-clip" clipPathUnits="objectBoundingBox">
              <use href="#pocket" transform="scale(.002 .003125)" />
            </clipPath>
            <linearGradient id="glass-tint" x2="0.8" y2="1">
              <stop stopColor="#c595ff" stopOpacity=".5" />
              <stop offset=".5" stopColor="#9461f8" stopOpacity=".38" />
              <stop offset="1" stopColor="#442097" stopOpacity=".85" />
            </linearGradient>
          </defs>
          <use href="#pocket" fill="url(#glass-tint)" stroke="#e5baff" strokeWidth="3" />
        </svg>
        <div className="folder-stamp"><FiCode /> Skills</div>
        <span className="file-count">{number(active)} / {number(last)}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const track = useRef(null);
  const stage = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current;
    const panel = stage.current;
    let frame;
    function update() {
      const bounds = section.getBoundingClientRect();
      const view = panel.getBoundingClientRect();
      const travel = bounds.height - view.height;
      if (travel <= 0) return;

      // The sticky panel moves inside its track by exactly the scroll distance.
      const progress = Math.max(0, Math.min(1, (view.top - bounds.top) / travel));
      const opening = Math.max(0, Math.min(1, (window.innerHeight - view.top) / view.height * 2 - .7));
      panel.style.setProperty('--open', opening);
      setActive(Math.round(progress * last));
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  function goTo(index) {
    const bounds = track.current.getBoundingClientRect();
    const travel = bounds.height - stage.current.offsetHeight;
    const top = parseFloat(getComputedStyle(stage.current).top);
    window.scrollTo({ top: window.scrollY + bounds.top - top + travel * index / last });
  }

  return (
    <section id="skills" ref={track} className="skill-track" aria-label="My skills" style={{ '--steps': last }}>
      <div className="skill-stage" ref={stage}>
        <div className="frame skill-layout">
          <div className="skill-copy">
            <div className="eyebrow">02 / My skills</div>
            <div aria-live="polite" aria-atomic="true" className="skill-preview">
              <div key={active}>
                <h2>{files[active].name}</h2>
                <p>{files[active].text}</p>
              </div>
            </div>
            <div className="skill-controls">
              <button className="circle" disabled={active === 0} aria-label="Previous skill" onClick={() => goTo(active - 1)}><FiArrowLeft /></button>
              <button className="circle" disabled={active === last} aria-label="Next skill" onClick={() => goTo(active + 1)}><FiArrowRight /></button>
              <span><FiArrowDown /> {active === last ? 'Scroll to projects' : 'Scroll to browse'}</span>
            </div>
          </div>
          <Folder active={active} />
          <ul className="skill-list">
            {files.map(({ name, Icon, text }) => (
              <li key={name}><Icon aria-hidden="true" /><div><h3>{name}</h3><p>{text}</p></div></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
