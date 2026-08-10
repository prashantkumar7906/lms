import { useState } from 'react';
import { Trophy, Zap, Clock, Target, Flame, Crown, Medal, Search, Sparkles, ArrowUpRight } from 'lucide-react';
import { LEADERBOARDS } from '../../data/mockData';
import type { LeaderboardEntry } from '../../data/mockData';

export function StudentLeaderboard() {
  const [selectedQuiz, setSelectedQuiz] = useState<string>('as-001');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<'all' | 'weekly' | 'cohort'>('cohort');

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
        return { background: 'rgba(245,130,78,0.15)', color: 'var(--accent-orange)', border: '1px solid rgba(245,130,78,0.3)' };
      default:
        return { background: 'rgba(123,97,255,0.15)', color: 'var(--accent-purple)', border: '1px solid rgba(123,97,255,0.3)' };
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'rgba(57,168,65,0.15)',
              border: '1px solid rgba(57,168,65,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Trophy size={20} color="var(--accent-green)" />
            </div>
            <h1 className="text-title" style={{ color: 'var(--text-primary)' }}>Quiz & Swiftness Leaderboard</h1>
          </div>
          <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
            Real-time rankings calculated by <strong>Accuracy</strong>, <strong>Swiftness (Answer Speed)</strong>, and <strong>Streak Multipliers</strong>.
          </p>
        </div>

        {/* Time / Scope Filter */}
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-elevated)', padding: 4, borderRadius: 10, border: '1px solid var(--border)' }}>
          {[
            { id: 'cohort', label: 'My Cohort (MCA)' },
            { id: 'weekly', label: 'This Week' },
            { id: 'all',    label: 'All Time' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setTimeFilter(f.id as any)}
              className="btn btn-sm"
              style={{
                background: timeFilter === f.id ? 'var(--accent-green)' : 'transparent',
                color: timeFilter === f.id ? '#fff' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 12px',
                fontSize: '0.8125rem',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Assessment Selector Tabs */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
        {Object.entries(LEADERBOARDS).map(([key, board]) => (
          <button
            key={key}
            onClick={() => setSelectedQuiz(key)}
            className="card"
            style={{
              padding: '12px 18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minWidth: 220,
              background: selectedQuiz === key ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              border: selectedQuiz === key ? '1.5px solid var(--accent-green)' : '1px solid var(--border)',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: selectedQuiz === key ? 'rgba(57,168,65,0.2)' : 'var(--bg-base)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: selectedQuiz === key ? 'var(--accent-green)' : 'var(--text-muted)',
            }}>
              <Zap size={16} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="text-subhead" style={{ color: 'var(--text-primary)', fontWeight: selectedQuiz === key ? 600 : 400 }}>{board.title}</div>
              <div className="text-caption" style={{ color: 'var(--text-muted)' }}>{board.totalParticipants} Participants</div>
            </div>
          </button>
        ))}
      </div>

      {/* Top 3 Podium Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 16,
        alignItems: 'end',
      }}>
        {/* Rank 2 - Silver */}
        {topThree[1] && (
          <div className="card animate-fade-in delay-100" style={{
            padding: 24, textAlign: 'center', position: 'relative',
            border: '1.5px solid rgba(192,192,192,0.3)',
            background: 'linear-gradient(180deg, rgba(192,192,192,0.06) 0%, var(--bg-surface) 100%)',
          }}>
            <div style={{
              position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
              background: '#94a3b8', color: '#0f172a', fontWeight: 800, fontSize: '0.75rem',
              padding: '2px 10px', borderRadius: 99, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Medal size={12} /> #2 SILVER
            </div>
            <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '8px auto 12px', background: 'rgba(148,163,184,0.2)', border: '2px solid #94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: '#f1f5f9' }}>
              {topThree[1].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 2 }}>{topThree[1].name}</div>
            <div className="text-caption" style={{ color: 'var(--text-muted)', marginBottom: 14 }}>{topThree[1].program}</div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
              <span className="badge" style={getSpeedBadgeStyle(topThree[1].speedBadge)}>{topThree[1].speedBadge} ({topThree[1].avgSpeedSeconds}s/q)</span>
            </div>

            <div style={{ padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 10, display: 'flex', justifyContent: 'space-around' }}>
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Accuracy</div>
                <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{topThree[1].accuracy}%</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Points</div>
                <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{topThree[1].totalScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        {/* Rank 1 - Champion Gold */}
        {topThree[0] && (
          <div className="card animate-fade-in" style={{
            padding: '28px 24px', textAlign: 'center', position: 'relative',
            border: '2px solid rgba(234,179,8,0.5)',
            background: 'linear-gradient(180deg, rgba(234,179,8,0.12) 0%, var(--bg-surface) 100%)',
            transform: 'scale(1.03)',
            boxShadow: '0 12px 36px rgba(234,179,8,0.15)',
          }}>
            <div style={{
              position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)',
              background: '#eab308', color: '#000', fontWeight: 800, fontSize: '0.8125rem',
              padding: '3px 14px', borderRadius: 99, display: 'flex', alignItems: 'center', gap: 5,
              boxShadow: '0 4px 12px rgba(234,179,8,0.4)',
            }}>
              <Crown size={14} fill="#000" /> #1 CHAMPION
            </div>
            <div style={{ width: 76, height: 76, borderRadius: '50%', margin: '10px auto 14px', background: 'rgba(234,179,8,0.25)', border: '3px solid #eab308', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#fef08a' }}>
              {topThree[0].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-title" style={{ color: 'var(--text-primary)', marginBottom: 2, fontSize: '1.25rem' }}>{topThree[0].name}</div>
            <div className="text-caption" style={{ color: 'var(--text-muted)', marginBottom: 14 }}>{topThree[0].program}</div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
              <span className="badge" style={getSpeedBadgeStyle(topThree[0].speedBadge)}>{topThree[0].speedBadge} ({topThree[0].avgSpeedSeconds}s/q)</span>
            </div>

            <div style={{ padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: 10, display: 'flex', justifyContent: 'space-around', border: '1px solid rgba(234,179,8,0.2)' }}>
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Accuracy</div>
                <div className="text-body" style={{ fontWeight: 700, color: '#eab308' }}>{topThree[0].accuracy}%</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Total Score</div>
                <div className="text-body" style={{ fontWeight: 800, color: 'var(--accent-green)', fontSize: '1.1rem' }}>{topThree[0].totalScore.toLocaleString()} XP</div>
              </div>
            </div>
          </div>
        )}

        {/* Rank 3 - Bronze */}
        {topThree[2] && (
          <div className="card animate-fade-in delay-200" style={{
            padding: 24, textAlign: 'center', position: 'relative',
            border: '1.5px solid rgba(217,119,6,0.3)',
            background: 'linear-gradient(180deg, rgba(217,119,6,0.06) 0%, var(--bg-surface) 100%)',
          }}>
            <div style={{
              position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
              background: '#d97706', color: '#fff', fontWeight: 800, fontSize: '0.75rem',
              padding: '2px 10px', borderRadius: 99, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <Medal size={12} /> #3 BRONZE
            </div>
            <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '8px auto 12px', background: 'rgba(217,119,6,0.2)', border: '2px solid #d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: '#fed7aa' }}>
              {topThree[2].name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-heading" style={{ color: 'var(--text-primary)', marginBottom: 2 }}>{topThree[2].name}</div>
            <div className="text-caption" style={{ color: 'var(--text-muted)', marginBottom: 14 }}>{topThree[2].program}</div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
              <span className="badge" style={getSpeedBadgeStyle(topThree[2].speedBadge)}>{topThree[2].speedBadge} ({topThree[2].avgSpeedSeconds}s/q)</span>
            </div>

            <div style={{ padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 10, display: 'flex', justifyContent: 'space-around' }}>
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Accuracy</div>
                <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{topThree[2].accuracy}%</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div className="text-caption" style={{ color: 'var(--text-muted)' }}>Points</div>
                <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>{topThree[2].totalScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Swiftness Formula Explainer */}
      <div className="card" style={{
        padding: '16px 20px',
        background: 'rgba(59,130,246,0.06)',
        border: '1px solid rgba(59,130,246,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Sparkles size={22} color="var(--accent-blue)" />
          <div>
            <div className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              How is your Swiftness Score calculated?
            </div>
            <div className="text-caption" style={{ color: 'var(--text-secondary)' }}>
              Base Correct (+100 pts) + Sub-3s Swiftness Bonus (+50 pts) + Rapid Streak Combo (up to +300 pts).
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-green">⚡ &lt; 2.5s = Lightning (+50 pts)</span>
          <span className="badge badge-blue">🚀 &lt; 3.5s = Blazing (+30 pts)</span>
          <span className="badge badge-orange">⏱️ &lt; 5.0s = Fast (+15 pts)</span>
        </div>
      </div>

      {/* User's Position Banner (if participating) */}
      {currentUserEntry && (
        <div style={{
          padding: '14px 20px',
          borderRadius: 12,
          background: 'linear-gradient(90deg, rgba(57,168,65,0.15) 0%, rgba(59,130,246,0.15) 100%)',
          border: '1px solid rgba(57,168,65,0.4)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'var(--accent-green)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800,
            }}>
              #{currentUserEntry.rank}
            </div>
            <div>
              <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Your Standing: </span>
              <span className="text-body" style={{ color: 'var(--accent-green)', fontWeight: 700 }}>Rank #{currentUserEntry.rank}</span>
              <span className="text-caption" style={{ color: 'var(--text-secondary)', marginLeft: 8 }}>· Top {Math.round((currentUserEntry.rank / currentBoard.totalParticipants) * 100)}% of cohort</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span className="badge" style={getSpeedBadgeStyle(currentUserEntry.speedBadge)}>{currentUserEntry.speedBadge} ({currentUserEntry.avgSpeedSeconds}s/q)</span>
            <div className="text-body" style={{ fontWeight: 800, color: 'var(--accent-green)', fontSize: '1.1rem' }}>
              {currentUserEntry.totalScore.toLocaleString()} XP
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Table Header Controls */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <div className="text-heading" style={{ color: 'var(--text-primary)' }}>
            Complete Ranking List ({filteredEntries.length})
          </div>
          <div style={{ position: 'relative', width: 240 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search student or program..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="input-field"
              style={{ width: '100%', paddingLeft: 34, fontSize: '0.8125rem' }}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 70 }}>Rank</th>
                <th>Student</th>
                <th>Accuracy</th>
                <th>Avg Swiftness</th>
                <th>Streak Bonus</th>
                <th style={{ textAlign: 'right' }}>Total XP</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map(entry => (
                <tr
                  key={entry.studentId}
                  style={{
                    background: entry.isCurrentUser ? 'rgba(57,168,65,0.08)' : undefined,
                    borderLeft: entry.isCurrentUser ? '3px solid var(--accent-green)' : '3px solid transparent',
                  }}
                >
                  {/* Rank */}
                  <td>
                    {entry.rank === 1 ? (
                      <span style={{ color: '#eab308', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}><Crown size={14} /> 1</span>
                    ) : entry.rank === 2 ? (
                      <span style={{ color: '#94a3b8', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}><Medal size={14} /> 2</span>
                    ) : entry.rank === 3 ? (
                      <span style={{ color: '#d97706', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4 }}><Medal size={14} /> 3</span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>#{entry.rank}</span>
                    )}
                  </td>

                  {/* Student info */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: entry.isCurrentUser ? 'rgba(57,168,65,0.2)' : 'var(--bg-elevated)',
                        border: entry.isCurrentUser ? '1.5px solid var(--accent-green)' : '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.75rem', fontWeight: 700,
                        color: entry.isCurrentUser ? 'var(--accent-green)' : 'var(--text-secondary)',
                      }}>
                        {entry.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-body" style={{ fontWeight: entry.isCurrentUser ? 700 : 500, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                          {entry.name}
                          {entry.isCurrentUser && <span className="badge badge-green" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>YOU</span>}
                        </div>
                        <div className="text-caption" style={{ color: 'var(--text-muted)' }}>{entry.program}</div>
                      </div>
                    </div>
                  </td>

                  {/* Accuracy */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 60, height: 5, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{ width: `${entry.accuracy}%`, height: '100%', background: entry.accuracy >= 90 ? 'var(--accent-green)' : entry.accuracy >= 75 ? 'var(--accent-blue)' : 'var(--accent-orange)', borderRadius: 99 }} />
                      </div>
                      <span className="text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{entry.accuracy}%</span>
                      <span className="text-caption" style={{ color: 'var(--text-muted)' }}>({entry.correctAnswers}/{entry.totalQuestions})</span>
                    </div>
                  </td>

                  {/* Avg Speed */}
                  <td>
                    <span className="badge" style={getSpeedBadgeStyle(entry.speedBadge)}>
                      {entry.speedBadge} ({entry.avgSpeedSeconds}s)
                    </span>
                  </td>

                  {/* Streak Bonus */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent-orange)' }}>
                      <Flame size={14} />
                      <span className="text-body" style={{ fontWeight: 600 }}>+{entry.streakBonus} pts</span>
                    </div>
                  </td>

                  {/* Total Score */}
                  <td style={{ textAlign: 'right' }}>
                    <div className="text-body" style={{ fontWeight: 700, color: 'var(--accent-green)' }}>
                      {entry.totalScore.toLocaleString()} XP
                    </div>
                    <div className="text-caption" style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      Base: {entry.basePoints} + Speed: {entry.speedBonus}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentLeaderboard;
