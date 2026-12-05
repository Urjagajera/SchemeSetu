import { useCallback, useEffect, useRef, useState } from 'react';
import { SPEECH_LANG, VoiceLanguage } from './useVoiceInput';

/**
 * Read aloud with the browser's own text-to-speech (speechSynthesis): free, and the text never leaves the device.
 * Voices come from the operating system: English and Hindi are common, Gujarati is missing on many phones and PCs,
 * so `hasVoice(lang)` lets the button say so and offer another language instead of reading Gujarati badly.
 */

export type ReadState = 'idle' | 'speaking' | 'paused';

const synth = (): SpeechSynthesis | null => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null);

/**
 * The voices that can read a language, best first: an exact "hi-IN" before any other "hi-…", and voices on the device
 * before online ones (which need the internet and sometimes stay silent).
 */
export function voicesFor(voices: SpeechSynthesisVoice[], lang: VoiceLanguage): SpeechSynthesisVoice[] {
  const wanted = SPEECH_LANG[lang].toLowerCase();
  const norm = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-');
  const rank = (v: SpeechSynthesisVoice) => (norm(v) === wanted ? 0 : 2) + (v.localService === false ? 1 : 0);
  return voices.filter((v) => norm(v).startsWith(`${lang}-`) || norm(v) === lang).sort((x, y) => rank(x) - rank(y));
}

export const voiceFor = (voices: SpeechSynthesisVoice[], lang: VoiceLanguage): SpeechSynthesisVoice | null => voicesFor(voices, lang)[0] ?? null;

/** The language a text is written in, from its letters: SetuAI may answer in English while the page is in Hindi. */
export function textLanguage(text: string): VoiceLanguage {
  const count = (re: RegExp) => (text.match(re) ?? []).length;
  const hi = count(/[\u0900-\u097f]/g);
  const gu = count(/[\u0a80-\u0aff]/g);
  if (Math.max(hi, gu) * 2 < count(/[a-z]/gi)) return 'en';
  if (hi === 0 && gu === 0) return 'en';
  return gu > hi ? 'gu' : 'hi';
}

/** Long text is read in sentence-sized pieces: some browsers stop after about 15 seconds of one utterance. */
export function speechChunks(text: string, max = 220): string[] {
  const parts = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?।|])\s+/);
  const out: string[] = [];
  for (const p of parts) {
    if (!p) continue;
    if (p.length <= max) out.push(p);
    else for (let i = 0; i < p.length; i += max) out.push(p.slice(i, i + max));
  }
  return out;
}

/** A voice that hasn't started by now (often an online one) is given up and the next one tried. */
const START_LIMIT_MS = 5_000;
/** Speaking again right after cancel() is dropped by some browsers; this short wait avoids it. */
const AFTER_CANCEL_MS = 80;
/** Without a suitable voice browsers "finish" at once without a sound: more than 12 letters can't be read this fast. */
const SILENT_MS = 150;

export type ReadFailure = { id: string; lang: VoiceLanguage; reason: 'no-voice' | 'no-sound' };

export function useReadAloud() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => synth()?.getVoices() ?? []);
  const [state, setState] = useState<ReadState>('idle');
  const [readingId, setReadingId] = useState<string | null>(null);
  const [failure, setFailure] = useState<ReadFailure | null>(null);
  const runRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Chrome forgets an utterance nobody holds on to, and then never says that it ended.
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const supported = synth() !== null;

  useEffect(() => {
    const s = synth();
    if (!s) return;
    const load = () => setVoices(s.getVoices());
    load();
    s.addEventListener?.('voiceschanged', load);
    // Some browsers fill the list late and don't announce it.
    const later = [300, 1_500, 4_000].map((ms) => setTimeout(load, ms));
    return () => {
      runRef.current++;
      clearTimeout(timerRef.current);
      later.forEach(clearTimeout);
      s.removeEventListener?.('voiceschanged', load);
      s.cancel();
    };
  }, []);

  /** False only when the browser lists its voices and none speaks the language. An empty list means "not known yet". */
  const hasVoice = useCallback((lang: VoiceLanguage) => voices.length === 0 || voiceFor(voices, lang) !== null, [voices]);

  const stop = useCallback(() => {
    runRef.current++;
    clearTimeout(timerRef.current);
    synth()?.cancel();
    setState('idle');
    setReadingId(null);
  }, []);

  const speak = useCallback((id: string, text: string, lang: VoiceLanguage) => {
    const s = synth();
    const chunks = speechChunks(text);
    if (!s || !chunks.length) return;
    const run = ++runRef.current;
    clearTimeout(timerRef.current);
    setFailure(null);

    const known = s.getVoices();
    const usable = voicesFor(known, lang);
    const giveUp = (reason: ReadFailure['reason']) => {
      runRef.current++;
      clearTimeout(timerRef.current);
      s.cancel();
      setState('idle');
      setReadingId(null);
      setFailure({ id, lang, reason });
    };
    if (known.length > 0 && usable.length === 0) return giveUp('no-voice');
    // With no list yet, let the browser choose by language.
    const tries: Array<SpeechSynthesisVoice | null> = usable.length ? usable.slice(0, 3) : [null];

    const play = (index: number, attempt: number) => {
      if (runRef.current !== run) return;
      if (index >= chunks.length) {
        setState('idle');
        setReadingId(null);
        return;
      }
      const voice = tries[attempt];
      const u = new SpeechSynthesisUtterance(chunks[index]);
      u.lang = voice?.lang ?? SPEECH_LANG[lang];
      if (voice) u.voice = voice;
      u.rate = 0.95;
      let done = false;
      let startedAt = 0;
      const finish = (next: () => void) => {
        if (done || runRef.current !== run) return;
        done = true;
        clearTimeout(timerRef.current);
        next();
      };
      const failed = () =>
        finish(() => {
          const listed = s.getVoices();
          const late = voice ? [] : voicesFor(listed, lang); // the list often appears only after the first attempt
          if (!voice) tries.push(...late.slice(0, 3));
          if (attempt + 1 >= tries.length) return giveUp(!voice && listed.length > 0 && late.length === 0 ? 'no-voice' : 'no-sound');
          s.cancel();
          timerRef.current = setTimeout(() => play(index, attempt + 1), AFTER_CANCEL_MS);
        });
      u.onstart = () => {
        startedAt = Date.now();
        clearTimeout(timerRef.current);
      };
      u.onend = () => {
        const silent = startedAt > 0 && Date.now() - startedAt < SILENT_MS && chunks[index].replace(/[^\p{L}]/gu, '').length > 12;
        if (silent) failed();
        else finish(() => play(index + 1, attempt));
      };
      u.onerror = failed;
      utteranceRef.current = u;
      timerRef.current = setTimeout(failed, START_LIMIT_MS);
      s.speak(u);
    };

    setReadingId(id);
    setState('speaking');
    // A reader left on pause stays silent for everything after it, so always take it off pause first.
    s.resume();
    if (s.speaking || s.pending) {
      s.cancel();
      timerRef.current = setTimeout(() => play(0, 0), AFTER_CANCEL_MS);
    } else {
      play(0, 0); // at once: phones only allow sound that starts directly from the tap
    }
  }, []);

  const pause = useCallback(() => {
    synth()?.pause();
    setState('paused');
  }, []);
  const resume = useCallback(() => {
    synth()?.resume();
    setState('speaking');
  }, []);

  return { supported, hasVoice, speak, pause, resume, stop, state, readingId, failure };
}

export type ReadAloud = ReturnType<typeof useReadAloud>;
