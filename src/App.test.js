import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('navigation targets sections on the same page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Narayanan N/i })).toBeInTheDocument();
  const links = within(screen.getByRole('navigation')).getAllByRole('link');
  expect(links.map(link => link.hash)).toEqual(['#home', '#about', '#projects', '#contact']);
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

test('project cards expand to reveal their live app or repository links', () => {
  render(<App />);
  const projects = screen.getAllByRole('article');
  expect(projects).toHaveLength(8);
  const parser = screen.getByRole('button', { name: /Resume AI Parser/i });
  projects.forEach(project => {
    const card = within(project);
    const button = card.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    if (button === parser) {
      expect(card.getByRole('link', { name: /View live app/i })).toHaveAttribute(
        'href', 'https://aiparser-iota.vercel.app/'
      );
    } else {
      expect(card.getByRole('link').href).toMatch(/^https:\/\/github.com\/NarayananN-2004\//);
    }
    fireEvent.click(button);
    expect(card.queryByRole('link')).not.toBeInTheDocument();
  });
  fireEvent.click(screen.getByRole('button', { name: /Srinivasa Yatra/i }));
  expect(screen.getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
    'href', 'https://github.com/NarayananN-2004/SRINIVASA-YATRA/tree/main'
  );
});
