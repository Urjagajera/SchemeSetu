import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const mocks = vi.hoisted(() => ({
  language: 'en' as 'en' | 'hi' | 'gu',
  getEligibleSchemesPage: vi.fn(),
}));

vi.mock('../contexts/AuthContext', () => ({ useAuth: () => ({ isAuthenticated: false, profile: {} }) }));
// The real dictionaries, so the test reads the wording people actually see.
vi.mock('../contexts/LanguageContext', async () => {
  const { TRANSLATIONS } = await import('../constants/translations');
  const dict = TRANSLATIONS as unknown as Record<string, Record<string, string>>;
  return { useTranslation: () => ({ t: (key: string) => dict[mocks.language][key] || dict.en[key] || key, language: mocks.language }) };
});
vi.mock('../hooks/useBookmarks', () => ({ useBookmarks: () => ({ bookmarks: [], toggleBookmark: () => {} }) }));
vi.mock('../hooks/useStates', () => ({ useStates: () => ['Gujarat'] }));
vi.mock('../hooks/useVocabulary', () => ({ useVocabulary: () => ({ vocab: null, loading: false }) }));
vi.mock('../services/schemeService', () => ({ schemeService: { getEligibleSchemesPage: mocks.getEligibleSchemesPage } }));
vi.mock('../services/eligibilityService', () => ({ eligibilityService: { getEligibilityReport: vi.fn() } }));

import { Eligibility } from './Eligibility';

const WORDS = {
  en: { title: 'Find Matching Schemes', next: 'Next', age: 'Date of Birth', gender: 'Gender', state: 'Select Your State', occupation: 'Select Your Occupation', income: 'Declared Annual Income (₹)', category: 'Social Category', residence: 'Residence Area', land: 'Own Cultivable Land?', prev: 'Previous', find: 'Find Schemes', none: "No matching welfare schemes found. Let's adjust criteria.", guest: 'Guest Eligibility Matches', male: 'Male', select: 'Select…', yes: 'Yes', rural: 'Rural' },
  hi: { title: 'अपने लिए योजनाएँ खोजें', next: 'अगला', age: 'जन्म तिथि', gender: 'लिंग', state: 'अपना राज्य चुनें', occupation: 'अपना व्यवसाय चुनें', income: 'घोषित वार्षिक आय (₹)', category: 'सामाजिक श्रेणी', residence: 'निवास क्षेत्र', land: 'क्या खेती योग्य भूमि के मालिक हैं?', prev: 'पिछला', find: 'योजनाएँ खोजें', none: 'कोई मेल खाती कल्याणकारी योजना नहीं मिली। आइए मानदंड बदलकर देखें।', guest: 'अतिथि पात्रता परिणाम', male: 'पुरुष', select: 'चुनें…', yes: 'हाँ', rural: 'ग्रामीण' },
  gu: { title: 'તમારા માટે યોજનાઓ શોધો', next: 'આગળ', age: 'જન્મ તારીખ', gender: 'લિંગ', state: 'તમારું રાજ્ય પસંદ કરો', occupation: 'તમારો વ્યવસાય પસંદ કરો', income: 'જાહેર કરેલી વાર્ષિક આવક (₹)', category: 'સામાજિક વર્ગ', residence: 'રહેઠાણ વિસ્તાર', land: 'શું ખેતીલાયક જમીન ધરાવો છો?', prev: 'પાછળ', find: 'યોજનાઓ શોધો', none: 'કોઈ મેળ ખાતી કલ્યાણ યોજના મળી નથી. ચાલો માપદંડ બદલીએ.', guest: 'મહેમાન પાત્રતા પરિણામો', male: 'પુરુષ', select: 'પસંદ કરો…', yes: 'હા', rural: 'ગ્રામીણ' },
} as const;

beforeEach(() => {
  mocks.language = 'en';
  mocks.getEligibleSchemesPage.mockReset();
  mocks.getEligibleSchemesPage.mockResolvedValue({ data: [], total: 0, hasMore: false, page: 1 });
});

const text = () => document.body.textContent ?? '';

async function walk(lang: 'en' | 'hi' | 'gu') {
  mocks.language = lang;
  const w = WORDS[lang];
  const user = userEvent.setup();
  render(<MemoryRouter><Eligibility /></MemoryRouter>);
  // step 1
  expect(text()).toContain(w.title);
  expect(text()).toContain(w.age);
  expect(text()).toContain(w.gender);
  const seen: string[] = [text()];
  fireEvent.change(document.querySelector('input[type="date"]') as HTMLInputElement, { target: { value: `${new Date().getFullYear() - 30}-01-01` } });
  await user.click(screen.getByRole('button', { name: w.next }));
  // step 2
  seen.push(text());
  expect(text()).toContain(w.state);
  expect(text()).toContain(w.occupation);
  expect(text()).toContain(w.income);
  expect(text()).toContain(w.select);
  await user.type(document.querySelector('input[type="number"]') as HTMLInputElement, '100000');
  await user.click(screen.getByRole('button', { name: w.next }));
  // step 3
  seen.push(text());
  expect(text()).toContain(w.category);
  expect(text()).toContain(w.residence);
  expect(text()).toContain(w.land);
  expect(text()).toContain(w.rural);
  expect(text()).toContain(w.yes);
  expect(screen.getByRole('button', { name: w.prev })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: w.find }));
  await act(async () => {});
  expect(text()).toContain(w.guest);
  expect(text()).toContain(w.none);
  seen.push(text());
  return seen.join(' ');
}

describe('Eligibility wizard: every step and the results screen in each language', () => {
  it.each(['en', 'hi', 'gu'] as const)('%s', async (lang) => {
    await walk(lang);
    expect(mocks.getEligibleSchemesPage).toHaveBeenCalledTimes(1);
  });

  it('Hindi and Gujarati show none of the old hardcoded English wording', async () => {
    for (const lang of ['hi', 'gu'] as const) {
      const all = await walk(lang);
      for (const english of ['Find Matching Schemes', 'Enter Your Age', 'Select Your State', 'Declared Annual Income', 'Own Cultivable Land', 'Previous', 'Find Schemes', 'Guest Eligibility Matches', 'Select…']) {
        expect(all, `${lang}: ${english}`).not.toContain(english);
      }
      document.body.innerHTML = '';
    }
  });

  it('the answers still go to the matcher as the same plain values, whatever the language', async () => {
    await walk('hi');
    const sent = mocks.getEligibleSchemesPage.mock.calls[0][0];
    expect(sent.age).toBe('30');
    expect(sent.income).toBe('100000');
  });
});

describe('Eligibility wizard: screen readers hear what each question is', () => {
  it('the date of birth, state, occupation and income fields are named by their labels', async () => {
    mocks.language = 'en';
    const user = userEvent.setup();
    render(<MemoryRouter><Eligibility /></MemoryRouter>);
    expect(screen.getByLabelText('Date of Birth').getAttribute('type')).toBe('date');
    fireEvent.change(screen.getByLabelText('Date of Birth'), { target: { value: `${new Date().getFullYear() - 30}-01-01` } });
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByLabelText('Select Your State').tagName).toBe('SELECT');
    expect(screen.getByLabelText('Select Your Occupation').tagName).toBe('SELECT');
    expect(screen.getByLabelText('Declared Annual Income (₹)').getAttribute('type')).toBe('number');
  });

  it('a row of choices is a named group, and each choice says whether it is picked', async () => {
    mocks.language = 'en';
    render(<MemoryRouter><Eligibility /></MemoryRouter>);
    const group = screen.getByRole('group', { name: 'Gender' });
    const male = within(group).getByRole('button', { name: 'Male' });
    expect(male.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(male);
    expect(within(screen.getByRole('group', { name: 'Gender' })).getByRole('button', { name: 'Male' }).getAttribute('aria-pressed')).toBe('true');
  });
});

/**
 * Found on the live site on 2026-12-05: "Next" on step 2 became the submit button in the middle of the click (React reused
 * the same button), so a real browser sent the form and skipped step 3. jsdom doesn't do that, so the test checks the cause.
 */
describe('Eligibility wizard: step 3 is never skipped', () => {
  const toStep2 = async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Eligibility /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Next' }));
    return user;
  };

  it('the "Next" button is not turned into the submit button', async () => {
    const user = await toStep2();
    const next = screen.getByRole('button', { name: 'Next' });
    await user.click(next);
    expect(screen.getByRole('button', { name: 'Find Schemes' })).not.toBe(next);
    expect(next.isConnected).toBe(false);
  });

  it('Enter in the income box goes to step 3 instead of sending the form', async () => {
    await toStep2();
    fireEvent.submit(document.querySelector('form') as HTMLFormElement);
    expect(text()).toContain('Social Category');
    expect(mocks.getEligibleSchemesPage).not.toHaveBeenCalled();
  });
});
