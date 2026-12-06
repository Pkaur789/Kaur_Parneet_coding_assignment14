import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('shows basic information and every required section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Parneet');
  ['Selected work', 'Skills & tools', 'Learning resources', 'Developer setup'].forEach(title => {
    expect(screen.getByRole('heading', { name: title })).toBeVisible();
  });
});

test('shows all six projects with project illustrations, technology lists and links', () => {
  render(<App />);
  const work = document.getElementById('work')!;
  expect(within(work).getAllByRole('article')).toHaveLength(6);
  expect(within(work).getAllByRole('img')).toHaveLength(6);
  within(work).getAllByRole('article').forEach(card => {
    expect(within(card).getByRole('link')).toHaveAttribute('href');
    expect(within(card).getByRole('list')).toBeVisible();
  });
});

test('filters projects and resets the filter using the reused library controls', () => {
  render(<App />);
  fireEvent.change(screen.getByRole('combobox', { name: 'Filter projects' }), { target: { value: 'Front end' } });
  expect(screen.getByRole('heading', { name: 'UI Garden' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Prairie Garden Catalog' })).not.toBeInTheDocument();
  expect(screen.getByText('1 project')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Reset filter' }));
  expect(screen.getByText('6 projects')).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Prairie Garden Catalog' })).toBeVisible();
});
