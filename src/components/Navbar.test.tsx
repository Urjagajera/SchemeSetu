import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const mocks = vi.hoisted(() => ({ language: 'en' as 'en' | 'hi' | 'gu' }));
vi.mock('../contexts/LanguageContext', async () => {
  const { TRANSLATIONS } = await import('../constants/translations');
  const dict = TRANSLATIONS as unknown as Record<string, Record<string, string>>;
  return { useTranslation: () => ({ t: (key: string) => dict[mocks.language][key] || dict.en[key] || key, language: mocks.language, setLanguage: () => {} }) };
});
vi.mock('../contexts/AuthContext', () => ({ useAuth: () => ({ user: null, isAuthenticated: false, logout: () => {} }) }));
vi.mock('../contexts/ThemeContext', () => ({ useTheme: () => ({ theme: 'light', toggleTheme: () => {} }) }));

import { Navbar } from './Navbar';
import { TRANSLATIONS } from '../constants/translations';

const dict = TRANSLATIONS as unknown as Record<'en' | 'hi' | 'gu', Record<string, string>>;
beforeEach(() => { mocks.language = 'en'; });

/** The ☰ button of phones and tablets. */
const menuButton = () => document.querySelector('button[aria-controls="mobile-menu"]')!;

describe.each(['en', 'hi', 'gu'] as const)('Navbar in %s', (lang) => {
  it('names the Dashboard link and the language row in the language', () => {
    mocks.language = lang;
    render(<MemoryRouter initialEntries={['/login']}><Navbar /></MemoryRouter>);
    expect(document.body.textContent).toContain(dict[lang].shDashboard);
    // the language row is inside the phone menu
    fireEvent.click(menuButton());
    expect(screen.queryAllByText(dict[lang].shLanguage).length).toBeGreaterThan(0);
  });
});

describe('the Login button remembers the page you are on', () => {
  const loginHrefs = () => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')).filter((h) => h?.startsWith('/login'));

  it('on a search, both Login links (desktop and phone menu) come back to that search', () => {
    render(<MemoryRouter initialEntries={['/search?q=farmer']}><Navbar /></MemoryRouter>);
    fireEvent.click(menuButton());
    const hrefs = loginHrefs();
    expect(hrefs.length).toBe(2);
    for (const h of hrefs) expect(h).toBe('/login?redirect=%2Fsearch%3Fq%3Dfarmer');
  });

  it('on the home page, Login is plain', () => {
    render(<MemoryRouter initialEntries={['/']}><Navbar /></MemoryRouter>);
    expect(loginHrefs()).toEqual(['/login']);
  });
});

describe('tablets (under 1280px): the links are in the menu, not squeezed beside the name', () => {
  it('shows the link row only from 1280px, and the menu button below it', () => {
    render(<MemoryRouter initialEntries={['/search']}><Navbar /></MemoryRouter>);
    expect(document.querySelector('header nav')!.className).toMatch(/hidden xl:flex/);
    expect(menuButton().parentElement!.className).toMatch(/xl:hidden/);
    fireEvent.click(menuButton());
    const menu = document.getElementById('mobile-menu')!;
    expect([...menu.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual(expect.arrayContaining(['/search', '/ai', '/help']));
  });
});
