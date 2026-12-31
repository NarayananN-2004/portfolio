import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import collage from '../art/portrait-collage.webp';
import './About.css';

const skills = ['React', 'Embedded Systems', 'IoT', 'Robotics', 'ESP32', 'Arduino', 'STM32'];
const details = [
  ['Skills', 'I build responsive web apps in React, connect them to APIs and manage interface state. On the hardware side, I work with ESP32, Arduino Uno and STM32 microcontrollers.'],
  ['Internship at NIT Trichy', 'At the National Institute of Technology Tiruchirappalli, I worked on real-time sensor monitoring and control. My projects included an AWS dashboard and encrypting images and sensor readings on ESP32 boards.'],
  ['Robotics experience', 'Through my robotics club and student projects, I’ve built a voice-controlled car, a desktop entertainment bot and a connected gas detector for deep wells.'],
];

export default function About() {
  const [expanded, setExpanded] = useState(0);
  return (
    <section id="about">
      <div className="marquee" aria-hidden="true">
        {[0, 1].map(n => <div key={n}>{skills.map(skill => <span key={skill}>{skill}</span>)}</div>)}
      </div>
      <div className="frame bio" data-reveal="rise">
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
