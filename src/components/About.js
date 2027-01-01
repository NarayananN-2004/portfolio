import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { SkillsMarquee } from './Skills';
import collage from '../art/portrait-collage.webp';
import portrait from '../art/narayanan.webp';
import useLanyard from './useLanyard';
import './About.css';

const details = [
  ['Web development & hardware', 'I build responsive web apps in React, connect them to APIs and manage interface state. On the hardware side, I work with ESP32, Arduino Uno and STM32 microcontrollers.'],
  ['Internship at NIT Trichy', 'At the National Institute of Technology Tiruchirappalli, I worked on real-time sensor monitoring and control. My projects included an AWS dashboard and encrypting images and sensor readings on ESP32 boards.'],
  ['Robotics experience', 'Through my robotics club and student projects, I’ve built a voice-controlled car, a desktop entertainment bot and a connected gas detector for deep wells.'],
];

function Badge() {
  const [flipped, setFlipped] = useState(false);
  const { root, dragged } = useLanyard();
  return (
    <div className="lanyard" ref={root}>
      <svg className="badge-strap" stroke="#517992" strokeWidth="11" viewBox="-50 0 100 80" aria-hidden="true">
        <path id="strap-line" d="M0 0V80" fill="none" stroke="inherit" strokeWidth="inherit" strokeLinejoin="round" />
        <use href="#strap-line" stroke="#93bfd5" strokeWidth="9" />
        <text stroke="none" dy="2.5"><textPath href="#strap-line" startOffset="38%">NN</textPath></text>
      </svg>
      <div className="badge-holder">
        <button className="about-badge" aria-label="Flip Narayanan's ID badge"
          aria-pressed={flipped} onClick={event => {
            if (!event.detail || !dragged.current) setFlipped(!flipped);
          }}>
          <span className="badge-face" aria-hidden={flipped}>
            <img draggable="false" src={portrait} alt="" />
            <strong>Narayanan<br /><span>N.</span></strong>
            <span className="badge-code" />
            <small>2027</small>
          </span>
          <span className="badge-face badge-back" aria-hidden={!flipped}>Web<br />Developer</span>
        </button>
      </div>
    </div>
  );
}

export default function About() {
  const [expanded, setExpanded] = useState(0);
  return (
    <section id="about">
      <SkillsMarquee />
      <div className="frame bio" data-reveal="rise">
        <Badge />
        <div className="collage">
          <img src={collage} alt="Narayanan in a collage of circuitry, code and landscapes" loading="lazy" />
        </div>
        <div>
          <div className="eyebrow">01 / About</div>
          <h2>Behind <span>the work</span></h2>
          <p>I’m Narayanan, an Electronics and Communication Engineering student. I build React interfaces, connected devices and robots.</p>
          <div className="notes">
            {details.map(([label, text], index) => (
              <div className="note" key={label}>
                <h3>
                  <button aria-expanded={expanded === index} aria-controls={`note-${index}`} onClick={() => setExpanded(expanded === index ? -1 : index)}>
                    {label}<FiPlus />
                  </button>
                </h3>
                <div id={`note-${index}`} className="fold" aria-hidden={expanded !== index}>
                  <div><p>{text}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
