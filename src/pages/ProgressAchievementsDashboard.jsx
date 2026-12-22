import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Trophy,
  Flame,
  Award,
  Sparkles,
  RefreshCw,
  ChevronRight,
  MapPin,
  GraduationCap,
} from 'lucide-react';
import { api } from '../services/api';
import useDashboardData from '../hooks/useDashboardData';
import { selectCurrentUser } from '../store/authSlice';
import RankCard from '../components/RankCard';
import { safeImageUrl } from '../utils/safeImageUrl';

const LeaderboardAvatar = ({ name = 'Student', picture, size = 'w-10 h-10', textSize = 'text-xs', bg = 'bg-[#EEF2F6] text-brand-slate' }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [picture]);

  const initials =
    name
      .replace(/^You\s*\((.+)\)$/i, '$1')
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'ST';

  // Only http(s) or a base64 image data URL reaches <img src>.
  const safePicture = safeImageUrl(picture);

  if (safePicture && !imgError) {
    return (
      <img
        src={safePicture}
        alt={name}
        onError={() => setImgError(true)}
        className={`${size} rounded-full object-cover flex-shrink-0 border-2 border-white shadow-sm`}
      />
    );
  }

  return (
    <div
      className={`${size} ${bg} rounded-full flex items-center justify-center font-extrabold ${textSize} flex-shrink-0 border-2 border-white shadow-sm`}
    >
      {initials}
    </div>
  );
};

const ProgressAchievementsDashboard = () => {
  const { data: dashboardRes } = useDashboardData();
  const reduxUser = useSelector(selectCurrentUser);
  const userStats = dashboardRes?.data?.user;

  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadLeaderboard = useCallback(async (force = false) => {
    try {
      if (force) setRefreshing(true);
      else setLoading(true);
      setError('');
      const res = await api.getWeeklyLeaderboard(50, { force });
      const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
      setEntries(list);
    } catch (err) {
      setError(err?.message || 'Could not load weekly leaderboard');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadLeaderboard(false);
  }, [loadLeaderboard]);

  const topThree = entries.slice(0, 3);
  const currentUserEntry = entries.find((e) => e.is_current);

  const studentName =
    [reduxUser?.first_name, reduxUser?.last_name].filter(Boolean).join(' ').trim() ||
    reduxUser?.name ||
    userStats?.name ||
    (currentUserEntry?.name
      ? currentUserEntry.name.replace(/^You\s*\((.+)\)$/i, '$1')
      : '') ||
    'Student';
  const studentDistrict =
    reduxUser?.district || userStats?.district || currentUserEntry?.district || '—';
  const studentStream =
    (reduxUser?.stream && reduxUser.stream !== 'N/A' ? reduxUser.stream : '') ||
    (userStats?.stream && userStats.stream !== 'N/A' ? userStats.stream : '') ||
    currentUserEntry?.stream ||
    'A/L Student';
  const studentPhoto =
    reduxUser?.picture ||
    reduxUser?.profile_picture ||
    reduxUser?.avatar ||
    reduxUser?.avatar_url ||
    reduxUser?.profile_image ||
    reduxUser?.photo_url ||
    currentUserEntry?.picture ||
    '';

  return (
    <div className="w-full text-brand-navy flex flex-col gap-6 animate-modal-in pb-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-brand-slate">
        <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={12} />
        <span className="text-sky-2 font-bold">Progress & Achievements</span>
      </div>

      {/* Header Banner + Student Rank Card */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-stretch">
      <div className="relative overflow-hidden bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-5 sm:p-7 shadow-pill-sm flex flex-col justify-between">
        <div
          className="absolute -top-20 -right-16 w-64 h-64 bg-sky-1/15 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/70 flex items-center justify-center flex-shrink-0">
              <Trophy size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-ink tracking-tight">
                  Weekly Leaderboard
                </h1>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-coral bg-coral/10 px-2.5 py-0.5 rounded-full">
                  <Flame size={12} />
                  XP Race
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-slate mt-1">
                Top G.C.E. A/L learners ranked by XP earned from quizzes and lessons over the last 7 days.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => loadLeaderboard(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#F8FAFC] border border-[#C3C6D7] hover:bg-[#EEF2F7] text-xs font-bold text-brand-ink transition-colors cursor-pointer disabled:opacity-60 self-start sm:self-center"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Personal Summary Strip */}
        <div className="relative z-10 mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-brand-slate">Your Weekly Rank</span>
            <span className="font-heading text-xl font-extrabold text-sky-2 whitespace-nowrap">
              #{currentUserEntry?.rank ?? userStats?.island_rank ?? '—'}
            </span>
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-brand-slate">Weekly XP</span>
            <span className="font-heading text-xl font-extrabold text-brand-ink whitespace-nowrap">
              {(currentUserEntry?.xp ?? userStats?.xp ?? 0).toLocaleString()} XP
            </span>
          </div>
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-brand-slate">Day Streak</span>
            <span className="font-heading text-xl font-extrabold text-coral flex items-center gap-1 whitespace-nowrap">
              <Flame size={16} />
              {userStats?.day_streak ?? 0}d
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <RankCard
          name={studentName}
          district={studentDistrict}
          stream={studentStream}
          islandRank={userStats?.island_rank ?? currentUserEntry?.rank}
          districtRank={userStats?.district_rank ?? reduxUser?.district_rank}
          zScore={userStats?.z_score ?? reduxUser?.z_score}
          photo={studentPhoto}
          className="mx-auto"
        />
      </div>
      </div>

      {/* Top 3 Podium */}
      {!loading && topThree.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topThree.map((item) => {
            const isGold = item.rank === 1;
            const isSilver = item.rank === 2;
            const badgeStyle = isGold
              ? 'bg-amber-100 text-amber-700 border-amber-200'
              : isSilver
              ? 'bg-slate-100 text-slate-700 border-slate-200'
              : 'bg-orange-100 text-orange-700 border-orange-200';
            const cardBorder = isGold
              ? 'border-amber-300/80 bg-gradient-to-b from-amber-50/70 to-white'
              : item.is_current
              ? 'border-sky-2/50 bg-[#EBF5FF]/40'
              : 'border-[#C3C6D7] bg-white';

            return (
              <div
                key={`podium-${item.rank}-${item.user_id}`}
                className={`rounded-2xl sm:rounded-[24px] border p-5 shadow-pill-sm flex flex-col items-center text-center ${cardBorder}`}
              >
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border mb-3 ${badgeStyle}`}>
                  {isGold ? <Award size={12} /> : <Sparkles size={12} />}
                  Rank #{item.rank}
                </span>
                <LeaderboardAvatar
                  name={item.name}
                  picture={item.picture}
                  size="w-16 h-16"
                  textSize="text-base"
                  bg={
                    item.is_current
                      ? 'bg-sky-2 text-white'
                      : isGold
                      ? 'bg-amber-200 text-amber-900'
                      : 'bg-[#EEF2F6] text-brand-slate'
                  }
                />
                <h3 className={`mt-3 font-heading text-base font-extrabold truncate max-w-full ${item.is_current ? 'text-sky-2' : 'text-brand-ink'}`}>
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-extrabold text-brand-ink">
                  {(Number(item.xp) || 0).toLocaleString()} XP
                </p>
                {(item.stream || item.district) && (
                  <p className="mt-1.5 text-[11px] font-medium text-brand-slate flex items-center justify-center gap-2 flex-wrap">
                    {item.stream && (
                      <span className="inline-flex items-center gap-1">
                        <GraduationCap size={12} />
                        {item.stream}
                      </span>
                    )}
                    {item.district && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} />
                        {item.district}
                      </span>
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Full Leaderboard Table */}
      <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-5 sm:p-6 shadow-pill-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink">
            All Rankings
          </h2>
          <span className="text-xs font-semibold text-brand-slate">
            {entries.length} {entries.length === 1 ? 'learner' : 'learners'}
          </span>
        </div>

        {error && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-2.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] animate-pulse"
              >
                <div className="w-6 h-4 rounded bg-slate-200" />
                <div className="w-10 h-10 rounded-full bg-slate-200" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-32 rounded bg-slate-200" />
                  <div className="h-3 w-20 rounded bg-slate-200" />
                </div>
                <div className="h-4 w-16 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-10 px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <Trophy className="w-10 h-10 text-amber-500 mx-auto mb-2" />
            <p className="text-sm font-bold text-brand-ink">No leaderboard activity yet</p>
            <p className="text-xs text-brand-slate mt-1">
              Complete a quiz or lesson this week to appear on the leaderboard!
            </p>
            <Link
              to="/mcq-exam"
              className="inline-flex items-center gap-1.5 mt-4 px-5 py-2 rounded-full bg-brand-ink text-white text-xs font-bold hover:opacity-90 transition-opacity"
            >
              Start a Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {entries.map((item) => {
              const isGold = item.rank === 1;
              const isUser = Boolean(item.is_current);
              const rowStyle = isUser
                ? 'bg-[#EBF5FF] border-sky-2/40'
                : isGold
                ? 'bg-amber-50/70 border-amber-200/80'
                : 'bg-white border-[#E2E8F0]';
              const rankColor = isUser
                ? 'text-sky-2'
                : isGold
                ? 'text-amber-600'
                : 'text-brand-slate';

              return (
                <div
                  key={`${item.rank}-${item.user_id}`}
                  className={`flex items-center gap-3 sm:gap-4 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border ${rowStyle} transition-transform duration-150 hover:scale-[1.005]`}
                >
                  <span className={`text-xs sm:text-sm font-extrabold w-7 text-center flex-shrink-0 ${rankColor}`}>
                    #{item.rank}
                  </span>

                  <LeaderboardAvatar
                    name={item.name}
                    picture={item.picture}
                    size="w-9 h-9 sm:w-10 sm:h-10"
                    bg={
                      isUser
                        ? 'bg-sky-2 text-white'
                        : isGold
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-[#EEF2F6] text-brand-slate'
                    }
                  />

                  <div className="flex-1 min-w-0">
                    <p className={`text-xs sm:text-sm font-bold truncate ${isUser ? 'text-sky-2' : 'text-brand-ink'}`}>
                      {item.name}
                    </p>
                    <p className="text-[11px] font-medium text-brand-slate truncate">
                      {[item.stream, item.district].filter(Boolean).join(' · ') || 'G.C.E. A/L Student'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs sm:text-sm font-extrabold text-brand-ink tabular-nums">
                      {(Number(item.xp) || 0).toLocaleString()} XP
                    </span>
                    {isGold && <Award size={16} className="text-amber-500" />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressAchievementsDashboard;
