import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { Logo } from './navibar';
import meadow from '../art/meadow.webp';
import sunset from '../art/sunset.webp';
import portrait from '../art/narayanan.webp';
import chip from '../art/chip.webp';
import sky from '../art/sky.webp';
import bot from '../image copy.png';
import workspace from './lap.jpeg';
import './Contact.css';

const profiles = [
  { name: 'GitHub', url: 'https://github.com/NarayananN-2004', Icon: FaGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/narayanan-n-09a807374', Icon: FaLinkedinIn },
];

export function SocialLinks({ compact = false }) {
  return (
    <div className="socials">
      {profiles.map(({ name, url, Icon }) => (
        <a key={url} className={compact ? 'circle' : 'social-link'} aria-label={name} href={url} target="_blank" rel="noreferrer">
          <Icon />
          {!compact && <><span className="roll" data-label={name}>{name}</span> <FiArrowUpRight /></>}
        </a>
      ))}
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="frame">
        <div data-reveal="rise" className="connect">
          <div className="eyebrow">03 / Contact</div>
          <h2>Let’s <span>talk</span></h2>
          <p>Have a project in mind? Reach out on LinkedIn or follow my work on GitHub.</p>
          <SocialLinks />
        </div>
        <div className="filmstrip" aria-hidden="true" data-reveal="rise">
          {[meadow, workspace, sunset, portrait, bot, sky, chip].map(image => (
            <img src={image} key={image} alt="" loading="lazy" />
          ))}
        </div>
        <footer>
          <Logo />
          <span>© {new Date().getFullYear()} Narayanan N</span>
          <a className="direction" href="#home">Back to top <span className="circle"><FiArrowUp /></span></a>
        </footer>
      </div>
    </section>
  );
}
