import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('navigation targets sections on the same page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /creative portfolio/i })).toBeInTheDocument();
  const links = within(screen.getByRole('navigation')).getAllByRole('link');
  expect(links.map(link => link.hash)).toEqual(['#home', '#about', '#projects', '#contact']);
  links.forEach(link => expect(document.querySelector(link.hash)).toBeInTheDocument());
});

test('project cards expand to reveal their repository links', () => {
  render(<App />);
  const projects = screen.getAllByRole('article');
  expect(projects).toHaveLength(6);
  projects.forEach(project => {
    const card = within(project);
    const button = card.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(card.getByRole('link').href).toMatch(/^https:\/\/github.com\/NarayananN-2004\//);
    fireEvent.click(button);
    expect(card.queryByRole('link')).not.toBeInTheDocument();
  });
});
