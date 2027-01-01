import { useId, useState } from 'react';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import youtubeRag from '../art/youtube-rag.webp';
import resumeParser from '../art/resume-ai-parser.webp';
import yatra from '../art/srinivasa-yatra.webp';
import blynk from '../TR.jpg';
import esp32 from '../art/entertainment-bot.webp';
import matlab from '../image.png';
import camera from '../art/camera-encryption.webp';
import sensors from '../art/sensor-encryption.webp';
import dashboard from '../art/aws-dashboard.webp';
import './Projects.css';

const projects = [
  {
    title: 'YOUTUBE-RAG Extension',
    tech: 'Browser Extension',
    description: 'Read a summary of a YouTube video and ask questions about its content in a side panel while you watch.',
    image: youtubeRag,
    imagePosition: 'right center',
    repo: 'Youtube-rag-extension',
    featured: true,
  },
  {
    title: 'Resume AI Parser',
    tech: 'Web App',
    description: 'Compare a résumé with a job description to see which keywords overlap and how closely the candidate’s qualifications match the role.',
    image: resumeParser,
    url: 'https://aiparser-iota.vercel.app/',
    linkLabel: 'View live app',
    featured: true,
  },
  {
    title: 'Srinivasa Yatra',
    tech: 'Web App',
    description: 'A pilgrimage planning website for exploring destinations like Kedarnath, browsing tours and checking the 2027 Yatra schedule.',
    image: yatra, repo: 'SRINIVASA-YATRA',
    liveUrl: 'https://srinivasa-yatra.vercel.app/',
    url: 'https://github.com/NarayananN-2004/SRINIVASA-YATRA/tree/main',
    featured: true,
  },
  {
    title: 'Deep well gas detector',
    tech: 'IoT',
    description: 'A connected gas detector that monitors deep wells in real time and gives an early warning when hazardous gases are detected.',
    image: blynk, repo: 'DEEP_WELL_HAZARD_GAS_DETECTION',
  },
  {
    title: 'Entertainment bot',
    tech: 'ESP32',
    description: 'A miniature desktop companion powered by an ESP32. A small display brings the bot to life with animated expressions.',
    image: esp32, repo: 'ESP32_Entertainment_BOT',
  },
  {
    title: 'Voice-controlled car',
    tech: 'MATLAB',
    description: 'A robotic car that responds to spoken directions. MATLAB processes voice commands to control the car’s movement.',
    image: matlab, repo: 'MATLAB_CAR',
  },
  {
    title: 'Camera encryption',
    tech: 'ESP32-CAM',
    description: 'An image capture system built at NIT Trichy that encrypts photographs from an ESP32-CAM module using AES.',
    image: camera, repo: 'AES',
  },
  {
    title: 'Sensor data encryption',
    tech: 'ESP32-WROOM',
    description: 'A prototype built at NIT Trichy to collect sensor readings and demonstrate encryption and decryption on the ESP32-WROOM.',
    image: sensors, repo: 'ESP32_encrypt',
  },
  {
    title: 'AWS sensor dashboard',
    tech: 'AWS / ESP32',
    description: 'A monitoring dashboard developed at NIT Trichy that displays sensor data collected with an ESP32 on AWS.',
    image: dashboard, repo: 'AWS_Sensor',
  },
];

function Project({ project, number }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const { title, tech, description, image, repo, linkLabel = 'View on GitHub' } = project;
  return (
    <article className={project.featured ? 'project featured' : 'project'} data-reveal="rise">
      <button className="project-toggle" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)}>
        <span className="cover">
          <img src={image} alt="" loading="lazy" style={{ objectPosition: project.imagePosition }} />
          <span className="tag">{tech}</span>
          <span className="project-title"><small>Project 0{number}</small>{title}</span>
          <span className="details-label">{open ? 'Close' : 'Details'}</span>
        </span>
        <FiChevronDown className="expand" />
      </button>
      <div className="fold" id={detailsId} aria-hidden={!open}>
        <div>
          <p>{description}</p>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              <span className="roll" data-label="View live app">View live app</span> <FiArrowUpRight />
            </a>
          )}
          <a href={project.url ?? `https://github.com/NarayananN-2004/${repo}`} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            <span className="roll" data-label={linkLabel}>{linkLabel}</span> <FiArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="frame">
      <div data-reveal="rise">
        <div className="eyebrow">03 / Work</div>
        <h2>Selected <span>projects</span></h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, i) => <Project project={project} number={i + 1} key={project.url ?? project.repo} />)}
      </div>
    </section>
  );
}
