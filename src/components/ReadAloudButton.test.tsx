import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { LanguageProvider } from '../contexts/LanguageContext';
import { ReadAloudButton } from './ReadAloudButton';
import { useReadAloud, voiceFor, voicesFor, speechChunks, textLanguage } from '../hooks/useReadAloud';
import type { VoiceLanguage } from '../hooks/useVoiceInput';

const voice = (lang: string) => ({ lang, name: lang, default: false, localService: true, voiceURI: lang }) as SpeechSynthesisVoice;

class FakeUtterance {
  text: string;
  lang = '';
  voice: SpeechSynthesisVoice | null = null;
  rate = 1;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

let spoken: FakeUtterance[] = [];
let calls: string[] = [];
function installSpeech(voices: SpeechSynthesisVoice[]) {
  spoken = [];
  calls = [];
  (window as unknown as { speechSynthesis: unknown }).speechSynthesis = {
    getVoices: () => voices,
    speaking: false,
    pending: false,
    speak: (u: FakeUtterance) => { calls.push('speak'); spoken.push(u); },
    cancel: vi.fn(() => calls.push('cancel')),
    pause: vi.fn(),
    resume: vi.fn(() => calls.push('resume')),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
  (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = FakeUtterance;
}

const Harness = ({ text, lang }: { text: string; lang: VoiceLanguage }) => {
  const reader = useReadAloud();
  return <ReadAloudButton id="benefits" text={text} lang={lang} reader={reader} />;
};
const renderButton = (text: string, lang: VoiceLanguage) => render(<LanguageProvider><Harness text={text} lang={lang} /></LanguageProvider>);

describe('voiceFor and speechChunks', () => {
  it('prefers the exact Indian voice, then any voice of the language', () => {
    expect(voiceFor([voice('hi'), voice('hi-IN')], 'hi')?.lang).toBe('hi-IN');
    expect(voiceFor([voice('en-US')], 'en')?.lang).toBe('en-US');
    expect(voiceFor([voice('en-US'), voice('hi-IN')], 'gu')).toBeNull();
  });

  it('splits long text at sentence ends, including the Hindi danda', () => {
    expect(speechChunks('पहला वाक्य। दूसरा वाक्य।')).toEqual(['पहला वाक्य।', 'दूसरा वाक्य।']);
    expect(speechChunks('a'.repeat(500)).every((c) => c.length <= 220)).toBe(true);
  });
});

describe('ReadAloudButton', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis;
  });

  it('reads the text with the matching voice, then offers pause and stop', () => {
    installSpeech([voice('en-IN'), voice('hi-IN')]);
    renderButton('Benefits. Up to ₹5,000 a year.', 'hi');
    fireEvent.click(screen.getByRole('button', { name: 'Read aloud' }));
    expect(spoken).toHaveLength(1);
    act(() => spoken[0].onend?.()); // the next sentence follows when the first one ends
    expect(spoken.map((u) => u.lang)).toEqual(['hi-IN', 'hi-IN']);
    expect(screen.getByRole('button', { name: 'Pause reading' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Stop reading' }));
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeTruthy();
  });

  it('goes back to "Read aloud" when the last piece finishes', () => {
    installSpeech([voice('en-IN')]);
    renderButton('One. Two.', 'en');
    fireEvent.click(screen.getByRole('button', { name: 'Read aloud' }));
    act(() => spoken[0].onend?.());
    act(() => spoken[1].onend?.());
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeTruthy();
  });

  it('says so when the device has no Gujarati voice', () => {
    installSpeech([voice('en-IN'), voice('hi-IN')]);
    renderButton('લાભ', 'gu');
    expect(screen.queryByRole('button', { name: 'Read aloud' })).toBeNull();
    expect(screen.getByText(/No Gujarati voice on this device/)).toBeTruthy();
  });

  it('shows nothing in a browser without speech', () => {
    const { container } = renderButton('Benefits', 'en');
    expect(container.textContent).toBe('');
  });
});

/** Found on the live site on 2026-12-04: each of these ended in silence. */
describe('read aloud: no more silence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis;
  });
  const press = () => fireEvent.click(screen.getByRole('button', { name: 'Read aloud' }));

  it('an empty voice list means "not known yet": the button is there, and the browser chooses the voice', () => {
    installSpeech([]);
    renderButton('Benefits. Five thousand rupees.', 'en');
    press();
    expect(spoken[0].lang).toBe('en-IN');
    expect(spoken[0].voice).toBeNull();
  });

  it('takes the browser off pause before speaking', () => {
    installSpeech([voice('en-IN')]);
    renderButton('Benefits.', 'en');
    press();
    expect(calls.slice(-2)).toEqual(['resume', 'speak']);
  });

  it('waits a moment after cancelling speech that was still going', () => {
    installSpeech([voice('en-IN')]);
    (window.speechSynthesis as unknown as { speaking: boolean }).speaking = true;
    renderButton('Benefits.', 'en');
    press();
    expect(spoken).toHaveLength(0);
    act(() => { vi.advanceTimersByTime(100); });
    expect(spoken).toHaveLength(1);
  });

  it('a voice that never starts is given up for the next one, and then the person is told', () => {
    const online = { ...voice('en-IN'), name: 'online', localService: false } as SpeechSynthesisVoice;
    installSpeech([online, voice('en-US')]);
    renderButton('Benefits of the scheme.', 'en');
    press();
    expect(spoken[0].voice?.name).toBe('online');
    act(() => { vi.advanceTimersByTime(5_200); });
    expect(spoken[1].voice?.name).toBe('en-US');
    act(() => { vi.advanceTimersByTime(5_200); });
    expect(screen.getByRole('status').textContent).toMatch(/No sound came out/);
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeTruthy();
  });

  it('a "finish" far too quick to be real counts as silence', () => {
    installSpeech([voice('hi-IN')]);
    renderButton('किसानों के लिए योजना और सहायता', 'hi');
    press();
    act(() => { spoken[0].onstart?.(); vi.advanceTimersByTime(40); spoken[0].onend?.(); });
    expect(screen.getByRole('status').textContent).toMatch(/No sound came out/);
  });

  it('prefers a voice on the device to an online one', () => {
    const online = { ...voice('en-IN'), name: 'online', localService: false } as SpeechSynthesisVoice;
    expect(voicesFor([online, voice('en-US'), voice('en-IN')], 'en').map((v) => v.name)).toEqual(['en-IN', 'online', 'en-US']);
  });

  it('reads an answer in the language it is written in', () => {
    expect(textLanguage('You can apply for PM-KISAN.')).toBe('en');
    expect(textLanguage('आप PM-KISAN के लिए आवेदन कर सकते हैं।')).toBe('hi');
    expect(textLanguage('તમે PM-KISAN માટે અરજી કરી શકો છો.')).toBe('gu');
  });
});
