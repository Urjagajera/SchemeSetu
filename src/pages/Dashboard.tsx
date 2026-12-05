import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/LanguageContext';
import { useBookmarks } from '../hooks/useBookmarks';
import { schemeService } from '../services/schemeService';
import { Scheme } from '../types';
import { QuickProfileForm } from '../components/QuickProfileForm';
import { profileCompleteness } from '../utils/profileCompleteness';
import { SchemeCard } from '../components/SchemeCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { LoadError } from '../components/LoadError';
import { 
  ClipboardCheck, 
  ArrowRight, 
  Bot, 
  TrendingUp, 
  Sparkles 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { RecentScheme, loadRecent, clearRecent } from '../utils/recentlyViewed';
import { useStoredTitles } from '../services/titleTranslations';

export const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const { bookmarks, toggleBookmark } = useBookmarks();
  
  const [recommended, setRecommended] = useState<Scheme[]>([]);
  // "New for you": schemes added in the last 14 days that fit the profile.
  const [newForYou, setNewForYou] = useState<{ data: Scheme[]; total: number }>({ data: [], total: 0 });
  // Recently viewed schemes (this device only), with their titles in the chosen language when already known.
  const [recent, setRecent] = useState<RecentScheme[]>(loadRecent);
  const recentTitles = useStoredTitles(recent.map((r) => r.id), language);
  const [trending, setTrending] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  // The latest schemes could not be loaded; Retry bumps `attempt`. (The recommendations keep their own offline fallback.)
  const [trendingFailed, setTrendingFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Determine profile completeness (the same fields the Eligibility page asks for, utils/profileCompleteness.ts)
  const completeness = profileCompleteness(profile);
  const { isComplete } = completeness;

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setTrendingFailed(false);
        // Load trending; a failure here is shown in its own card and does not stop the recommendations
        try {
          const allSchemes = await schemeService.getSchemes({ limit: 3 });
          setTrending(allSchemes.data.slice(0, 3));
        } catch {
          setTrendingFailed(true);
        }

        // Load recommended
        const [eligible, fresh] = await Promise.all([
          schemeService.getEligibleSchemes(profile),
          schemeService.getNewForYou(profile),
        ]);
        setRecommended(eligible);
        setNewForYou(fresh);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [profile, attempt]);

  const greeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return t('goodMorning');
    if (hr < 17) return t('goodAfternoon');
    return t('goodEvening');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto w-full space-y-8"
    >
      {/* Greetings Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs md:text-sm font-semibold text-on-surface-variant dark:text-zinc-500">
            {greeting()},
          </p>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-primary dark:text-white mt-1">
            {user?.name.split(' ')[0]}
          </h1>
          <p className="font-body text-xs md:text-sm text-on-surface-variant dark:text-zinc-400 mt-1">
            {t('dashboardOverviewDesc')}
          </p>
        </div>
        
        {/* Eligibility quick action */}
        <Link
          to="/eligibility"
          className="flex items-center justify-center gap-1.5 px-5 py-2.5 bg-secondary text-white dark:bg-sky-500 dark:text-zinc-950 rounded-full text-xs md:text-sm font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all w-fit"
        >
          <ClipboardCheck className="w-4 h-4" />
          {t('eligibility')}
        </Link>
      </div>

      {/* Main Grid: Left 2/3 Content, Right 1/3 Sidepanel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Profile Completion Card (if incomplete) */}
          {!isComplete && (
            // The missing answers are asked right here and saved to the profile.
            <QuickProfileForm />
          )}

          {/* New for you: schemes the weekly myScheme check added in the last 14 days that fit this profile */}
          {isComplete && !loading && (
            <section aria-labelledby="new-for-you" className="space-y-3">
              <h2 id="new-for-you" className="font-heading text-lg font-extrabold text-primary dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {t('newForYouTitle')}
                {newForYou.total > 0 && (
                  <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">{newForYou.total}</span>
                )}
              </h2>
              {newForYou.data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {newForYou.data.map(s => (
                    <SchemeCard key={s.id} scheme={s} isBookmarked={bookmarks.includes(s.id)} onToggleBookmark={() => toggleBookmark(s.id)} />
                  ))}
                </div>
              ) : (
                <p className="text-xs md:text-sm text-on-surface-variant dark:text-zinc-400 bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl px-4 py-3">
                  {t('newForYouNone')}
                </p>
              )}
            </section>
          )}

          {/* Recommendations / Trending Schemes Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-extrabold text-primary dark:text-white flex items-center gap-2">
                {isComplete ? (
                  <>
                    <Sparkles className="w-5 h-5 text-secondary dark:text-sky-400" />
                    {t('personalizedRecommendations')}
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5 text-secondary dark:text-sky-400" />
                    {t('trendingSchemes')}
                  </>
                )}
              </h2>
              <Link
                to="/search"
                className="text-secondary dark:text-sky-400 text-xs font-bold hover:underline flex items-center gap-1"
              >
                {t('browseAll')} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <LoadingSkeleton count={2} />
            ) : isComplete ? (
              recommended.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recommended.slice(0, 4).map(s => (
                    <SchemeCard
                      key={s.id}
                      scheme={s}
                      isBookmarked={bookmarks.includes(s.id)}
                      onToggleBookmark={() => toggleBookmark(s.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl">
                  <p className="text-sm text-on-surface-variant dark:text-zinc-550 italic">
                    {t('noMatchingSchemesFound')}
                  </p>
                </div>
              )
            ) : trendingFailed ? (
              <LoadError onRetry={() => setAttempt((n) => n + 1)} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trending.map(s => (
                  <SchemeCard
                    key={s.id}
                    scheme={s}
                    isBookmarked={bookmarks.includes(s.id)}
                    onToggleBookmark={() => toggleBookmark(s.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Side Widgets */}
        <div className="space-y-6">

          {/* Recently viewed (kept on this device) */}
          <section aria-labelledby="recently-viewed" className="bg-white dark:bg-zinc-900 border border-outline-variant dark:border-zinc-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 id="recently-viewed" className="font-heading text-sm md:text-base font-bold text-primary dark:text-white">
                {t('recentlyViewed')}
              </h2>
              {recent.length > 0 && (
                <button
                  type="button"
                  onClick={() => { clearRecent(); setRecent([]); }}
                  className="text-xs font-semibold text-on-surface-variant dark:text-zinc-400 hover:text-secondary dark:hover:text-sky-400 focus:outline-none"
                >
                  {t('clearRecent')}
                </button>
              )}
            </div>
            {recent.length > 0 ? (
              <ul className="space-y-2">
                {recent.map((r) => (
                  <li key={r.id}>
                    <Link to={`/schemes/${r.id}`} className="block rounded-lg px-3 py-2 hover:bg-surface-container-low dark:hover:bg-zinc-800 transition-colors">
                      <span className="block text-xs md:text-sm font-semibold text-on-surface dark:text-zinc-100 line-clamp-2">{recentTitles[r.id] ?? r.name}</span>
                      {r.authority && <span className="block text-xs text-on-surface-variant dark:text-zinc-500">{r.authority}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-on-surface-variant dark:text-zinc-500">{t('recentlyViewedEmpty')}</p>
            )}
          </section>
          
          {/* AI Shortcut Card */}
          <div className="bg-gradient-to-br from-primary to-secondary dark:from-zinc-900 dark:to-zinc-950 text-white rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4 min-h-48 border border-outline-variant/10">
            <div>
              <div className="w-10 h-10 rounded-full bg-white/10 dark:bg-zinc-800 flex items-center justify-center mb-4">
                <Bot className="w-5 h-5 text-sky-300" />
              </div>
              <h3 className="font-heading text-sm md:text-base font-bold text-white">
                {t('aiShortcut')}
              </h3>
              <p className="text-xs text-sky-100/75 mt-1">
                {t('aiShortcutDesc')}
              </p>
            </div>
            <Link
              to="/ai"
              className="mt-4 flex items-center justify-center gap-1.5 w-full py-2 bg-white text-secondary dark:bg-sky-500 dark:text-zinc-950 font-bold text-xs rounded-lg hover:bg-opacity-95 transition-all shadow-sm"
            >
              {t('startChat')}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>

    </motion.div>
  );
};

export default Dashboard;
