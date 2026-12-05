import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/LanguageContext';
import { useBookmarks } from '../hooks/useBookmarks';
import { useStates } from '../hooks/useStates';
import { useVocabulary } from '../hooks/useVocabulary';
import { stateLabel } from '../utils/stateLabel';
import { schemeService } from '../services/schemeService';
import { eligibilityService, EligibilityReport } from '../services/eligibilityService';
import { Scheme, UserProfile } from '../types';
import { SchemeCard } from '../components/SchemeCard';
import { EligibilityCard } from '../components/EligibilityCard';
import { FamilyPanel } from '../components/FamilyPanel';
import { memberProfile, FamilyMember } from '../services/familyService';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import Sidebar from '../components/Sidebar';
import { QuickProfileForm } from '../components/QuickProfileForm';
import { profileCompleteness } from '../utils/profileCompleteness';
import { ageFromDob } from '../utils/ageFromDob';
import { cn } from '../utils/cn';
import { 
  User, 
  MapPin, 
  Wallet, 
  HelpCircle, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Lock, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Eligibility: React.FC = () => {
  const { t, language } = useTranslation();
  const { vocab } = useVocabulary(language);
  const { isAuthenticated, profile: loggedInProfile } = useAuth();
  const { bookmarks, toggleBookmark } = useBookmarks();

  const [loading, setLoading] = useState(false);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [reports, setReports] = useState<Record<string, EligibilityReport>>({});

  // Guest Wizard State
  const [step, setStep] = useState(1);
  // Nothing is pre-answered: an unanswered question is "unknown" and never gates a scheme.
  const [guestProfile, setGuestProfile] = useState<UserProfile>({
    age: '',
    gender: '',
    state: '',
    category: '',
    occupation: '',
    income: '',
    residence: '',
    land: '',
    education: '',
    govtJob: '',
    incomeTax: '',
    bpl: '',
    pension: ''
  });

  const [wizardSubmitted, setWizardSubmitted] = useState(false);
  // Signed in: whose answers the results are for (null = the person themselves; see FamilyPanel).
  const [checkingFor, setCheckingFor] = useState<FamilyMember | null>(null);

  // Results come a page at a time. `usedProfile` is the profile the first page was worked out for, so "Show more" asks
  // about the same one.
  const [paging, setPaging] = useState({ page: 1, total: 0, hasMore: false });
  const [loadingMore, setLoadingMore] = useState(false);
  const usedProfile = useRef<UserProfile | null>(null);

  // States list for the wizard: the same fixed list of states and union territories as everywhere else.
  const states = useStates();
  const occupations = ['student', 'farmer', 'entrepreneur', 'senior citizen', 'unemployed', 'employee', 'other'];

  // Run matching
  const reportsFor = async (userProfile: UserProfile, list: Scheme[]) => {
    const reportMap: Record<string, EligibilityReport> = {};
    for (const scheme of list) {
      reportMap[scheme.id] = await eligibilityService.getEligibilityReport(userProfile, scheme);
    }
    return reportMap;
  };

  const evaluateEligibility = async (userProfile: UserProfile) => {
    try {
      setLoading(true);
      usedProfile.current = userProfile;
      const first = await schemeService.getEligibleSchemesPage(userProfile, 1);
      setSchemes(first.data);
      setPaging({ page: 1, total: first.total, hasMore: first.hasMore });
      // Generate report cards for each matching scheme
      setReports(await reportsFor(userProfile, first.data));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // The next page of matches, added under the ones already shown. A scheme that is already on the page is never added twice.
  const showMore = async () => {
    const userProfile = usedProfile.current;
    if (!userProfile || loadingMore) return;
    try {
      setLoadingMore(true);
      const nextPage = paging.page + 1;
      const next = await schemeService.getEligibleSchemesPage(userProfile, nextPage);
      const shown = new Set(schemes.map((s) => s.id));
      const fresh = next.data.filter((s) => !shown.has(s.id));
      const freshReports = await reportsFor(userProfile, fresh);
      setSchemes((prev) => [...prev, ...fresh]);
      setReports((prev) => ({ ...prev, ...freshReports }));
      setPaging({ page: nextPage, total: next.total, hasMore: next.hasMore });
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  };

  const showMoreButton = paging.hasMore ? (
    <div className="flex justify-center pt-2">
      <button
        type="button"
        data-testid="show-more"
        onClick={showMore}
        disabled={loadingMore}
        className="px-6 py-2.5 border border-secondary text-secondary dark:border-sky-500 dark:text-sky-400 rounded-lg text-xs md:text-sm font-bold hover:bg-secondary/10 transition-colors disabled:opacity-60"
      >
        {loadingMore ? t('optLoading') : t('recShowMore')}
      </button>
    </div>
  ) : null;

  // A signed-in user fills in the profile answers the check needs FIRST; results are only worked out once it is complete.
  const completeness = profileCompleteness(loggedInProfile);

  // Evaluate automatically if logged in
  useEffect(() => {
    if (isAuthenticated && completeness.isComplete) {
      evaluateEligibility(checkingFor ? memberProfile(checkingFor) : loggedInProfile);
    }
  }, [isAuthenticated, loggedInProfile, completeness.isComplete, checkingFor]);

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Enter in a box on an earlier step means "next", not "send".
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setWizardSubmitted(true);
    evaluateEligibility(guestProfile);
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setGuestProfile(prev => ({ ...prev, [field]: value }));
  };

  // A guest gives a date of birth; the age the matcher uses is worked out from it (nothing is saved).
  const handleDobChange = (dob: string) => {
    const age = ageFromDob(dob);
    setGuestProfile(prev => ({ ...prev, dob, age: age === null ? '' : String(age) }));
  };

  if (isAuthenticated && !completeness.isComplete) {
    return (
      <div className="flex h-[calc(100vh-4rem)] overflow-hidden bg-background dark:bg-zinc-950 transition-colors w-full">
        <Sidebar activePage="eligibility" />
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-testid="profile-gate"
            className="px-4 sm:px-6 lg:px-8 py-8 max-w-[50.4rem] mx-auto w-full space-y-6"
          >
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-extrabold text-primary dark:text-white">
                {t('elGateTitle')}
              </h1>
              <p className="font-body text-xs md:text-sm text-on-surface-variant dark:text-zinc-400 mt-1">
                {t('elGateDesc')}
              </p>
            </div>
            {/* Answered and saved right here; once complete, the results below replace this. */}
            <QuickProfileForm />
          </motion.div>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    const getStateLabel = (s: string) => stateLabel(s, vocab, t as (key: any) => string);

    const getOccupationLabel = (o: string) => {
      const key = `occ_${o.replace(/\s+/g, '_').toLowerCase()}`;
      return t(key as any) || o;
    };

    // One entry per profile field shown below; anything the user hasn't filled in reads "Not set".
    const hasText = (v?: string) => !!v && v.trim() !== '';
    const incomeNumber = parseInt(loggedInProfile.income ?? '', 10);
    const summaryItems: Array<{ label: string; value: string; set: boolean }> = [
      { label: t('ageLabel'), set: hasText(loggedInProfile.age), value: `${loggedInProfile.age} ${t('years') || 'yrs'}` },
      { label: t('genderLabel'), set: hasText(loggedInProfile.gender), value: t((loggedInProfile.gender ?? '').toLowerCase() as any) || (loggedInProfile.gender ?? '').toUpperCase() },
      { label: t('occupationLabel'), set: hasText(loggedInProfile.occupation), value: getOccupationLabel(loggedInProfile.occupation ?? '') },
      { label: t('incomeLabel'), set: !isNaN(incomeNumber), value: `₹${incomeNumber.toLocaleString()}` },
      { label: t('residence') || 'Residence', set: hasText(loggedInProfile.residence), value: t((loggedInProfile.residence ?? '').toLowerCase() as any) || (loggedInProfile.residence ?? '') },
      { label: t('stateLabel'), set: hasText(loggedInProfile.state), value: getStateLabel(loggedInProfile.state ?? '') },
      { label: t('socialCategory') || 'Social Category', set: hasText(loggedInProfile.category), value: (loggedInProfile.category ?? '').toUpperCase() },
      { label: t('education') || 'Education', set: hasText(loggedInProfile.education), value: loggedInProfile.education ?? '' },
    ].map(i => (i.set ? i : { ...i, value: t('notSet') }));

    return (
      <div className="flex h-[calc(100vh-4rem)] overflow-hidden bg-background dark:bg-zinc-950 transition-colors w-full">
        <Sidebar activePage="eligibility" />
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto w-full space-y-6"
          >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-primary dark:text-white">
              {t('eligibilityResults') || `${t('eligibility')} Results`}
            </h1>
            <p className="font-body text-xs md:text-sm text-on-surface-variant dark:text-zinc-450 mt-1">
              {t('basedOnSavedProfile')}{' '}
              <Link to="/profile" className="text-secondary dark:text-sky-400 font-bold hover:underline">
                {t('profile')}
              </Link>.
            </p>
          </div>
          <Link
            to="/profile"
            className="flex items-center gap-1.5 px-4 py-2 border border-secondary text-secondary dark:border-sky-500 dark:text-sky-400 rounded-lg text-xs font-bold hover:bg-secondary/10 hover:text-secondary transition-all w-fit"
          >
            {t('updateProfileBtn')}
          </Link>
        </div>

        {/* Checking for: me or a family member (their answers are kept under the account, not in my profile) */}
        <FamilyPanel selectedId={checkingFor?.id ?? null} onSelect={setCheckingFor} />

        {/* Profile overview cards (read only): only when the results are for the person themselves */}
        {!checkingFor && (<>
        <div className="bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl p-5 shadow-sm transition-colors space-y-4">
          <h2 className="font-heading text-sm md:text-base font-bold text-primary dark:text-white flex items-center justify-between">
            <span>{t('profileSummary')}</span>
            {!completeness.isComplete ? (
              <Link to="/profile" className="bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 px-3 py-0.5 rounded-full text-xs font-bold hover:underline">
                {t('profileIncomplete')}
              </Link>
            ) : (
              <span className="bg-[#d1fadf] text-[#027a48] px-3 py-0.5 rounded-full text-xs font-bold">
                {t('profileComplete')}
              </span>
            )}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {summaryItems.map((item, idx) => (
              <div key={idx} className="bg-surface-container-low dark:bg-zinc-950 p-2.5 rounded-lg text-xs">
                <p className="text-xs text-on-surface-variant dark:text-zinc-550 font-semibold">{item.label}</p>
                <p className="font-bold text-primary dark:text-white mt-0.5 truncate">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        </>)}

        {/* Eligible schemes reports */}
        <div className="space-y-6">
          <div className="pt-4">
            <h3 className="font-heading text-base md:text-lg font-bold text-primary dark:text-white">
              {t('availableMatches')} ({schemes.length}{paging.total > schemes.length ? ` / ${paging.total}` : ''})
            </h3>
            <p className="text-xs text-on-surface-variant dark:text-zinc-400 mt-0.5">{t('elSortedHint')}</p>
          </div>

          {loading ? (
            <LoadingSkeleton type="list" count={2} />
          ) : schemes.length > 0 ? (
            <div className="space-y-6">
              {schemes.map(s => {
                const report = reports[s.id];
                if (!report) return null;
                return (
                  <EligibilityCard
                    key={s.id}
                    report={report}
                    applyUrl={s.applyUrl}
                  />
                );
              })}
              {showMoreButton}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl max-w-md mx-auto shadow-sm">
              <p className="text-sm text-on-surface-variant dark:text-zinc-550 italic mb-4">
                {t('noMatchingSchemesFoundDetails')}
              </p>
              <Link to="/profile" className="px-5 py-2 bg-secondary text-white rounded-lg text-xs font-bold shadow-sm">
                {t('updateProfileBtn')}
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  </div>
);
}

  // ── 2. Guest Form Submitted Result View ────────────────────────────────────
  if (wizardSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto w-full space-y-6"
      >
        {/* Banner prompt to sign up */}
        <div className="bg-gradient-to-r from-secondary-container/20 to-tertiary-container/20 border border-secondary/20 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-center sm:text-left">
            <Lock className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-sm font-bold text-primary dark:text-white">{t('wzSaveTitle')}</h3>
              <p className="text-xs text-on-surface-variant dark:text-zinc-450 mt-0.5 leading-relaxed">
                {t('wzSaveDesc')}
              </p>
            </div>
          </div>
          <Link
            to="/register"
            className="flex items-center gap-1 px-4 py-2 bg-secondary text-white dark:bg-sky-500 dark:text-zinc-950 rounded-lg text-xs font-bold shadow-sm hover:opacity-95 whitespace-nowrap active:scale-95 transition-all"
          >
            {t('wzCreateAccount')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-extrabold text-primary dark:text-white">
            {t('wzGuestTitle')}
          </h1>
          <button
            onClick={() => {
              setWizardSubmitted(false);
              setStep(1);
            }}
            className="text-secondary dark:text-sky-400 font-bold hover:underline text-xs flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> {t('wzStartOver')}
          </button>
        </div>

        {loading ? (
          <LoadingSkeleton type="list" count={2} />
        ) : schemes.length > 0 ? (
          <div className="space-y-6">
            {schemes.map(s => {
              const report = reports[s.id];
              if (!report) return null;
              return (
                <EligibilityCard
                  key={s.id}
                  report={report}
                  applyUrl={s.applyUrl}
                />
              );
            })}
            {showMoreButton}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl max-w-md mx-auto shadow-sm">
            <p className="text-sm text-on-surface-variant dark:text-zinc-550 italic mb-4">
              {t('wzNoMatches')}
            </p>
            <button
              onClick={() => {
                setWizardSubmitted(false);
                setStep(1);
              }}
              className="px-5 py-2 bg-secondary text-white rounded-lg text-xs font-bold"
            >
              {t('wzModify')}
            </button>
          </div>
        )}
      </motion.div>
    );
  }

  // ── 3. Guest Form Multi-step Wizard View ──────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[500px] mx-auto px-4 py-16 w-full"
    >
      <div className="bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-2xl p-6 md:p-8 shadow-xl space-y-6 transition-colors">
        
        {/* Wizard Title */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 bg-secondary-container/20 text-secondary dark:text-sky-400 rounded-full flex items-center justify-center mx-auto mb-2">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="font-heading text-lg md:text-xl font-bold text-primary dark:text-white">
            {t('wzTitle')}
          </h1>
          <p className="text-xs text-on-surface-variant dark:text-zinc-400 max-w-xs mx-auto leading-relaxed">
            {t('wzIntro')}
          </p>
        </div>

        {/* Steps Indicators */}
        <div className="flex justify-around items-center py-1 relative select-none">
          <div className="absolute top-[16px] left-[15%] right-[15%] h-[2px] bg-outline-variant dark:bg-zinc-800 -z-0" />
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs border-2 z-10 transition-all",
                step >= s
                  ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500"
                  : "bg-white text-on-surface-variant border-outline-variant dark:bg-zinc-850 dark:border-zinc-700"
              )}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Wizard Form Content */}
        <form onSubmit={handleGuestSubmit} className="space-y-6 pt-2">
          
          {/* Step 1: Personal Demographic */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label htmlFor="wz-dob" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('pfDob')}
                </label>
                <input
                  id="wz-dob"
                  type="date"
                  max={new Date().toISOString().slice(0, 10)}
                  value={guestProfile.dob ?? ''}
                  onChange={(e) => handleDobChange(e.target.value)}
                  aria-describedby="wz-age"
                  className="w-full rounded-lg border-outline-variant dark:border-zinc-750 dark:bg-zinc-850 dark:text-white text-sm focus:ring-secondary focus:border-secondary py-2.5 px-3"
                  required
                />
                {/* The age it gives, shown but never typed */}
                <p id="wz-age" className="text-xs text-on-surface-variant dark:text-zinc-500">
                  {guestProfile.age ? `${t('pfAge')}: ${guestProfile.age} · ${t('ageFromDobNote')}` : t('ageFromDobNote')}
                </p>
              </div>

              <div className="space-y-1.5">
                <span id="wz-gender-label" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('genderLabel')}
                </span>
                <div role="group" aria-labelledby="wz-gender-label" className="grid grid-cols-3 gap-2">
                  {['male', 'female', 'other'].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleInputChange('gender', g)}
                      aria-pressed={guestProfile.gender === g}
                      className={cn(
                        "py-2.5 rounded-lg border text-xs font-semibold uppercase tracking-wide focus:outline-none transition-all",
                        guestProfile.gender === g
                          ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500 shadow-sm"
                          : "border-outline-variant text-on-surface dark:text-zinc-350 dark:border-zinc-700 dark:bg-zinc-900"
                      )}
                    >
                      {t(g as Parameters<typeof t>[0])}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Financial Geography */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label htmlFor="wz-state" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('wzState')}
                </label>
                <select id="wz-state"
                  value={guestProfile.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full rounded-lg border-outline-variant dark:border-zinc-750 dark:bg-zinc-850 dark:text-white text-sm focus:ring-secondary focus:border-secondary py-2.5 px-3"
                >
                  <option value="">{t('optSelect')}</option>
                  {states.map(s => (
                    <option key={s} value={s}>{stateLabel(s, vocab, t as (key: any) => string)}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wz-occupation" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('wzOccupation')}
                </label>
                <select id="wz-occupation"
                  value={guestProfile.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value)}
                  className="w-full rounded-lg border-outline-variant dark:border-zinc-750 dark:bg-zinc-850 dark:text-white text-sm focus:ring-secondary focus:border-secondary py-2.5 px-3"
                >
                  <option value="">{t('optSelect')}</option>
                  {occupations.map(o => (
                    <option key={o} value={o}>{t(`occ_${o.replace(/\s+/g, '_')}` as Parameters<typeof t>[0])}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wz-income" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('wzIncome')}
                </label>
                <input id="wz-income"
                  type="number"
                  min="0"
                  max="10000000"
                  step="10000"
                  value={guestProfile.income}
                  onChange={(e) => handleInputChange('income', e.target.value)}
                  className="w-full rounded-lg border-outline-variant dark:border-zinc-750 dark:bg-zinc-850 dark:text-white text-sm focus:ring-secondary focus:border-secondary py-2.5 px-3"
                  required
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Specific parameters */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <span id="wz-category-label" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('socialCategory')}
                </span>
                <div role="group" aria-labelledby="wz-category-label" className="grid grid-cols-4 gap-1.5">
                  {['general', 'sc', 'st', 'obc'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleInputChange('category', cat)}
                      aria-pressed={guestProfile.category === cat}
                      className={cn(
                        "py-2 rounded border text-xs font-bold uppercase tracking-wider focus:outline-none transition-all",
                        guestProfile.category === cat
                          ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500"
                          : "border-outline-variant text-on-surface dark:text-zinc-300 dark:border-zinc-700"
                      )}
                    >
                      {cat === 'general' ? t('wzCatGeneral') : cat.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span id="wz-residence-label" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('wzResidence')}
                </span>
                <div role="group" aria-labelledby="wz-residence-label" className="grid grid-cols-2 gap-3">
                  {['rural', 'urban'].map(res => (
                    <button
                      key={res}
                      type="button"
                      onClick={() => handleInputChange('residence', res)}
                      aria-pressed={guestProfile.residence === res}
                      className={cn(
                        "py-2 rounded border text-xs font-bold uppercase tracking-wide focus:outline-none transition-all",
                        guestProfile.residence === res
                          ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500"
                          : "border-outline-variant text-on-surface dark:text-zinc-300 dark:border-zinc-700"
                      )}
                    >
                      {res === 'rural' ? t('wzRural') : t('wzUrban')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span id="wz-land-label" className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                  {t('pfLand')}
                </span>
                <div role="group" aria-labelledby="wz-land-label" className="grid grid-cols-2 gap-3">
                  {['yes', 'no'].map(l => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => handleInputChange('land', l)}
                      aria-pressed={guestProfile.land === l}
                      className={cn(
                        "py-2 rounded border text-xs font-bold uppercase tracking-wide focus:outline-none transition-all",
                        guestProfile.land === l
                          ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500"
                          : "border-outline-variant text-on-surface dark:text-zinc-300 dark:border-zinc-700"
                      )}
                    >
                      {l === 'yes' ? t('optYes') : t('optNo')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status questions (optional): some schemes are not for government employees, income-tax payers or
                  pensioners, or are only for BPL families. Unanswered never rules a scheme out. */}
              {([
                ['govtJob', 'pfGovtJob', ['self', 'family', 'no']],
                ['incomeTax', 'pfIncomeTax', ['self', 'family', 'no']],
                ['bpl', 'pfBpl', ['yes', 'no']],
                ['pension', 'pfPension', ['yes', 'no']],
              ] as const).map(([field, label, options]) => (
                <div key={field} className="space-y-1.5">
                  <span id={`wz-${field}-label`} className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-zinc-500">
                    {t(label)}
                  </span>
                  <div role="group" aria-labelledby={`wz-${field}-label`} className={cn('grid gap-3', options.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
                    {options.map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => handleInputChange(field, o)}
                        aria-pressed={guestProfile[field] === o}
                        className={cn(
                          "py-2 rounded border text-xs font-bold uppercase tracking-wide focus:outline-none transition-all",
                          guestProfile[field] === o
                            ? "bg-secondary text-white border-secondary dark:bg-sky-500 dark:text-zinc-950 dark:border-sky-500"
                            : "border-outline-variant text-on-surface dark:text-zinc-300 dark:border-zinc-700"
                        )}
                      >
                        {t(o === 'self' ? 'stOptSelf' : o === 'family' ? 'stOptFamily' : o === 'yes' ? 'optYes' : o === 'no' && options.length === 3 ? 'stOptNo' : 'optNo')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-outline-variant dark:border-zinc-800">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface font-semibold text-xs md:text-sm focus:outline-none"
              >
                <ChevronLeft className="w-4 h-4" /> {t('wzPrev')}
              </button>
            ) : (
              <div />
            )}

            {/* The keys keep these two separate buttons. Without them React turns "Next" into the submit button in the
                middle of the click, and the browser sends the form, skipping step 3. */}
            {step < 3 ? (
              <button
                key="next"
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-1 px-5 py-2 bg-secondary text-white dark:bg-sky-500 dark:text-zinc-950 rounded-lg text-xs md:text-sm font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all focus:outline-none"
              >
                {t('wzNext')} <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                key="find"
                type="submit"
                className="px-6 py-2 bg-primary hover:bg-secondary text-white dark:bg-sky-500 dark:text-zinc-950 rounded-lg text-xs md:text-sm font-bold shadow-md active:scale-95 transition-all focus:outline-none"
              >
                {t('wzFind')}
              </button>
            )}
          </div>

        </form>

      </div>
    </motion.div>
  );
};

export default Eligibility;
