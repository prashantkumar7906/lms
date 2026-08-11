import React, { useState } from 'react';
import { Trophy, Zap, Flame, Crown, Medal, Search, Sparkles } from 'lucide-react';
import { LEADERBOARDS } from '../../data/mockData';
import type { LeaderboardEntry } from '../../data/mockData';

export default function StudentLeaderboard() {
  const [selectedQuiz, setSelectedQuiz] = useState<string>('as-001');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<'cohort' | 'weekly' | 'all'>('cohort');

  const currentBoard = LEADERBOARDS[selectedQuiz] || LEADERBOARDS['as-001'];
  const entries = currentBoard.entries || [];

  const filteredEntries = entries.filter(entry => 
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.program.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topThree = entries.slice(0, 3);
  const currentUserEntry = entries.find(e => e.isCurrentUser);

  const getSpeedBadgeStyle = (badge: LeaderboardEntry['speedBadge']) => {
    switch (badge) {
      case '⚡ Lightning':
        return { background: 'rgba(57,168,65,0.15)', color: 'var(--accent-green)', border: '1px solid rgba(57,168,65,0.3)' };
      case '🚀 Blazing':
        return { background: 'rgba(59,130,246,0.15)', color: 'var(--accent-blue)', border: '1px solid rgba(59,130,246,0.3)' };
      case '⏱️ Fast':
        return { background: 'rgba(249,153,48,0.15)', color: 'var(--accent-orange)', border: '1px solid rgba(249,153,48,0.3)' };
      default:
        return { background: 'rgba(134,77,122,0.15)', color: '#d8b4e2', border: '1px solid rgba(134,77,122,0.3)' };
    }
  };

  return (
    <div className="animate-fade-in flex flex-col gap-6 w-full max-w-6xl mx-auto">
      {/* ── Top Header ────────────────────────────────────────────── */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-display" style={{ color: 'var(--text-primary)' }}>
              Quiz & Swiftness Leaderboard
            </h1>
          </div>
          <p className="text-subhead" style={{ marginTop: 2 }}>
            Cohort standings based on <strong>Accuracy</strong>, <strong>Response Swiftness</strong>, and <strong>Streak Multipliers</strong>.
          </p>
        </div>

        {/* Time / Scope Filter */}
        <div className="flex gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)] self-start sm:self-auto">
          {[
            { id: 'cohort', label: 'My Cohort' },
            { id: 'weekly', label: 'This Week' },
            { id: 'all',    label: 'All Time' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setTimeFilter(f.id as any)}
              className="btn btn-ghost btn-sm"
              style={{
                padding: '4px 12px',
                fontSize: '0.75rem',
                borderRadius: 6,
                background: timeFilter === f.id ? 'var(--bg-surface)' : 'transparent',
                color: timeFilter === f.id ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: timeFilter === f.id ? 'var(--shadow-card)' : 'none',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {/* ── Assessment Selector Tabs ───────────────────────────────── */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {Object.entries(LEADERBOARDS).map(([key, board]) => (
          <button
            key={key}
            onClick={() => setSelectedQuiz(key)}
            className="card p-3.5 flex items-center gap-3 min-w-[220px] transition-all text-left"
            style={{
              background: selectedQuiz === key ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              borderColor: selectedQuiz === key ? 'var(--accent-green)' : 'var(--border)',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: selectedQuiz === key ? 'rgba(57,168,65,0.15)' : 'var(--bg-elevated)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: selectedQuiz === key ? 'var(--accent-green)' : 'var(--text-muted)',
              }}
            >
              <Zap size={16} />
            </div>
            <div>
              <div className="text-body font-semibold text-[var(--text-primary)] leading-tight">{board.title}</div>
              <div className="text-caption text-[var(--text-muted)]">{board.totalParticipants} Participants</div>
            </div>
          </button>
        ))}
      </div>

      {/* ── Top 3 Podium Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        {/* Rank 2 - Silver */}
        {topThree[1] && (
          <div
            className="card p-6 text-center relative flex flex-col justify-between"
            style={{
              borderColor: 'rgba(148,163,184,0.3)',
              background: 'linear-gradient(180deg, rgba(148,163,184,0.06) 0%, var(--bg-surface) 100%)',
            }}
          >
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 badge"
              style={{ background: '#94a3b8', color: '#0f172a', fontWeight: 800, padding: '3px 10px' }}
            >
              <Medal size={12} /> #2 SILVER
            </div>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                margin: '8px auto 12px',
                background: 'rgba(148,163,184,0.15)',
                border: '2px solid #94a3b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.125rem',
                fontWeight: 700,
                color: '#f1f5f9',
              }}
            >
              {topThree[1].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-heading text-[var(--text-primary)] mb-1">{topThree[1].name}</div>
            <div className="text-caption text-[var(--text-muted)] mb-3">{topThree[1].program}</div>

            <div className="flex justify-center mb-4">
              <span className="badge" style={getSpeedBadgeStyle(topThree[1].speedBadge)}>
                {topThree[1].speedBadge} ({topThree[1].avgSpeedSeconds}s/q)
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[var(--bg-elevated)] flex justify-around text-center">
              <div>
                <div className="text-caption">Accuracy</div>
                <div className="text-body font-semibold text-[var(--text-primary)]">{topThree[1].accuracy}%</div>
              </div>
              <div className="w-px bg-[var(--border)]" />
              <div>
                <div className="text-caption">Points</div>
                <div className="text-body font-bold text-[var(--accent-green)]">{topThree[1].totalScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        {/* Rank 1 - Champion Gold */}
        {topThree[0] && (
          <div
            className="card p-7 text-center relative flex flex-col justify-between"
            style={{
              borderColor: 'rgba(234,179,8,0.4)',
              background: 'linear-gradient(180deg, rgba(234,179,8,0.1) 0%, var(--bg-surface) 100%)',
              boxShadow: '0 8px 30px rgba(234,179,8,0.12)',
            }}
          >
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 badge"
              style={{ background: '#eab308', color: '#000', fontWeight: 800, padding: '4px 12px' }}
            >
              <Crown size={13} /> #1 CHAMPION
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                margin: '8px auto 12px',
                background: 'rgba(234,179,8,0.2)',
                border: '2px solid #eab308',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.375rem',
                fontWeight: 800,
                color: '#fef08a',
              }}
            >
              {topThree[0].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-title text-[var(--text-primary)] mb-1" style={{ fontSize: '1.25rem' }}>
              {topThree[0].name}
            </div>
            <div className="text-caption text-[var(--text-muted)] mb-3">{topThree[0].program}</div>

            <div className="flex justify-center mb-4">
              <span className="badge" style={getSpeedBadgeStyle(topThree[0].speedBadge)}>
                {topThree[0].speedBadge} ({topThree[0].avgSpeedSeconds}s/q)
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--bg-elevated)] border border-[rgba(234,179,8,0.2)] flex justify-around text-center">
              <div>
                <div className="text-caption">Accuracy</div>
                <div className="text-body font-bold text-[#eab308]">{topThree[0].accuracy}%</div>
              </div>
              <div className="w-px bg-[var(--border)]" />
              <div>
                <div className="text-caption">Total XP</div>
                <div className="text-heading font-extrabold text-[var(--accent-green)]">{topThree[0].totalScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        {/* Rank 3 - Bronze */}
        {topThree[2] && (
          <div
            className="card p-6 text-center relative flex flex-col justify-between"
            style={{
              borderColor: 'rgba(217,119,6,0.3)',
              background: 'linear-gradient(180deg, rgba(217,119,6,0.06) 0%, var(--bg-surface) 100%)',
            }}
          >
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 badge"
              style={{ background: '#d97706', color: '#fff', fontWeight: 800, padding: '3px 10px' }}
            >
              <Medal size={12} /> #3 BRONZE
            </div>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                margin: '8px auto 12px',
                background: 'rgba(217,119,6,0.15)',
                border: '2px solid #d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.125rem',
                fontWeight: 700,
                color: '#fed7aa',
              }}
            >
              {topThree[2].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-heading text-[var(--text-primary)] mb-1">{topThree[2].name}</div>
            <div className="text-caption text-[var(--text-muted)] mb-3">{topThree[2].program}</div>

            <div className="flex justify-center mb-4">
              <span className="badge" style={getSpeedBadgeStyle(topThree[2].speedBadge)}>
                {topThree[2].speedBadge} ({topThree[2].avgSpeedSeconds}s/q)
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[var(--bg-elevated)] flex justify-around text-center">
              <div>
                <div className="text-caption">Accuracy</div>
                <div className="text-body font-semibold text-[var(--text-primary)]">{topThree[2].accuracy}%</div>
              </div>
              <div className="w-px bg-[var(--border)]" />
              <div>
                <div className="text-caption">Points</div>
                <div className="text-body font-bold text-[var(--accent-green)]">{topThree[2].totalScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Swiftness Formula Explainer ─────────────────────────────── */}
      <div className="card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[var(--bg-surface)]">
        <div className="flex items-center gap-3">
          <Sparkles size={20} color="var(--accent-green)" className="shrink-0" />
          <div>
            <div className="text-body font-semibold text-[var(--text-primary)]">
              How Swiftness XP is Calculated
            </div>
            <div className="text-caption">
              Base Correct (+100 pts) + Swiftness Bonus (up to +50 pts for &lt;2.5s) + Streak Multiplier (+25 pts/consecutive).
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <span className="badge badge-green">⚡ &lt;2.5s (+50 XP)</span>
          <span className="badge badge-blue">🚀 &lt;3.5s (+30 XP)</span>
          <span className="badge badge-orange">⏱️ &lt;5.0s (+15 XP)</span>
        </div>
      </div>

      {/* ── User Standing Banner ─────────────────────────────────────── */}
      {currentUserEntry && (
        <div
          className="p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{
            background: 'rgba(57,168,65,0.08)',
            borderColor: 'rgba(57,168,65,0.3)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'var(--accent-green)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.875rem',
              }}
            >
              #{currentUserEntry.rank}
            </div>
            <div>
              <span className="text-body font-semibold text-[var(--text-primary)]">Your Current Standing: </span>
              <span className="text-body font-bold text-[var(--accent-green)]">Rank #{currentUserEntry.rank}</span>
              <span className="text-caption ml-2">· Top {Math.round((currentUserEntry.rank / currentBoard.totalParticipants) * 100)}% of cohort</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge" style={getSpeedBadgeStyle(currentUserEntry.speedBadge)}>
              {currentUserEntry.speedBadge} ({currentUserEntry.avgSpeedSeconds}s/q)
            </span>
            <div className="text-title font-extrabold text-[var(--accent-green)]">
              {currentUserEntry.totalScore.toLocaleString()} XP
            </div>
          </div>
        </div>
      )}

      {/* ── Full Ranking Table ───────────────────────────────────────── */}
      <section className="card p-0 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="text-heading">Complete Ranking Table</h3>
            <p className="text-caption">Showing {filteredEntries.length} verified participant scores</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search student or program..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="input-field w-full pl-9 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Rank</th>
                <th>Student</th>
                <th>Accuracy</th>
                <th>Swiftness</th>
                <th>Streak</th>
                <th style={{ textAlign: 'right' }}>Total XP</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map(entry => (
                <tr
                  key={entry.studentId}
                  style={{
                    background: entry.isCurrentUser ? 'rgba(57,168,65,0.06)' : undefined,
                    borderLeft: entry.isCurrentUser ? '3px solid var(--accent-green)' : '3px solid transparent',
                  }}
                >
                  <td>
                    {entry.rank === 1 ? (
                      <span className="font-bold text-[#eab308] flex items-center gap-1"><Crown size={13} /> 1</span>
                    ) : entry.rank === 2 ? (
                      <span className="font-bold text-[#94a3b8] flex items-center gap-1"><Medal size={13} /> 2</span>
                    ) : entry.rank === 3 ? (
                      <span className="font-bold text-[#d97706] flex items-center gap-1"><Medal size={13} /> 3</span>
                    ) : (
                      <span className="text-caption font-semibold">#{entry.rank}</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '50%',
                          background: entry.isCurrentUser ? 'rgba(57,168,65,0.2)' : 'var(--bg-elevated)',
                          border: entry.isCurrentUser ? '1px solid var(--accent-green)' : '1px solid var(--border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          color: entry.isCurrentUser ? 'var(--accent-green)' : 'var(--text-secondary)',
                        }}
                      >
                        {entry.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-body font-medium text-[var(--text-primary)]">
                          {entry.name} {entry.isCurrentUser && <span className="badge badge-green" style={{ fontSize: '0.625rem', padding: '1px 5px', marginLeft: 4 }}>YOU</span>}
                        </div>
                        <div className="text-caption text-[var(--text-muted)]">{entry.program}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-track" style={{ width: 50, height: 5 }}>
                        <div className="progress-fill" style={{ width: `${entry.accuracy}%` }} />
                      </div>
                      <span className="text-caption font-semibold">{entry.accuracy}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge" style={getSpeedBadgeStyle(entry.speedBadge)}>
                      {entry.speedBadge} ({entry.avgSpeedSeconds}s)
                    </span>
                  </td>
                  <td>
                    <span className="text-caption font-semibold text-[var(--accent-orange)] flex items-center gap-1">
                      <Flame size={12} /> +{entry.streakBonus}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="text-body font-bold text-[var(--accent-green)]">{entry.totalScore.toLocaleString()} XP</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
