import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import Skills from './components/Skills';

test('navigation targets sections on the same page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Narayanan N/i })).toBeInTheDocument();
  const links = within(screen.getByRole('navigation')).getAllByRole('link');
  expect(links.map(link => link.hash)).toEqual(['#home', '#about', '#skills', '#projects', '#contact']);
  links.forEach(link => expect(document.querySelector(link.hash)).toBeInTheDocument());
});

test('switching portfolio covers leaves the other sections in place', () => {
  render(<App />);
  const home = screen.getByRole('region', { name: /creative portfolio/i });
  const projects = document.getElementById('projects');
  const next = screen.getByRole('button', { name: 'Next portfolio cover' });
  fireEvent.click(next);
  expect(home).toHaveClass('sky');
  fireEvent.click(next);
  expect(home).toHaveClass('ink');
  fireEvent.click(next);
  expect(home).toHaveClass('meadow');
  expect(projects).toBeInTheDocument();
});

test('scrolling the folder brings each skill forward and reverses on scroll up', async () => {
  render(<Skills />);
  const track = screen.getByRole('region', { name: 'My skills' });
  const panel = track.querySelector('.skill-stage');
  // JSDOM doesn't lay out sticky elements. Simulate six 250px scroll intervals.
  panel.getBoundingClientRect = () => ({ top: 80, height: 700 });
  const skills = ['React', 'Embedded Systems', 'IoT', 'Robotics', 'ESP32', 'Arduino', 'STM32'];
  for (const index of [0, 1, 2, 3, 4, 5, 6, 5, 0]) {
    track.getBoundingClientRect = () => ({ top: 80 - index * 250, height: 2200 });
    fireEvent.scroll(window);
    await screen.findByRole('heading', { level: 2, name: skills[index] });
    expect(track.querySelector('.skill-file.current')).toHaveTextContent(skills[index]);
  }
});

test('project cards expand to reveal their live app or repository links', () => {
  render(<App />);
  const projects = screen.getAllByRole('article');
  expect(projects).toHaveLength(9);
  const parser = screen.getByRole('button', { name: /Resume AI Parser/i });
  const extension = screen.getByRole('button', { name: /YOUTUBE-RAG Extension/i });
  projects.forEach(project => {
    const card = within(project);
    const button = card.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    if (button === parser) {
      expect(card.getByRole('link', { name: /View live app/i })).toHaveAttribute(
        'href', 'https://aiparser-iota.vercel.app/'
      );
    } else if (button === extension) {
      expect(card.getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
        'href', 'https://github.com/NarayananN-2004/Youtube-rag-extension'
      );
    } else {
      expect(card.getByRole('link', { name: /View on GitHub/i }).href).toMatch(/^https:\/\/github.com\/NarayananN-2004\//);
    }
    fireEvent.click(button);
    expect(card.queryByRole('link')).not.toBeInTheDocument();
  });
  fireEvent.click(screen.getByRole('button', { name: /Srinivasa Yatra/i }));
  expect(screen.getByRole('link', { name: /View live app/i })).toHaveAttribute(
    'href', 'https://srinivasa-yatra.vercel.app/'
  );
  expect(screen.getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
    'href', 'https://github.com/NarayananN-2004/SRINIVASA-YATRA/tree/main'
  );
});
