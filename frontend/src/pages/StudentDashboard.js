import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getMyResults, getProfile } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ user, logout }) => {
  const navigate = useNavigate();
  return (
    <>
      <style>{`
        .jh-sidebar { width:240px; min-height:100vh; flex-shrink:0; background:linear-gradient(180deg,#0a0f2c 0%,#0d1540 60%,#0a1128 100%); border-right:1px solid rgba(212,175,55,0.15); display:flex; flex-direction:column; font-family:'Outfit',sans-serif; position:sticky; top:0; height:100vh; }
        .jh-sidebar-header { padding:24px 20px 20px; border-bottom:1px solid rgba(255,255,255,0.07); }
        .jh-sidebar-logo { display:flex; align-items:center; gap:10px; margin-bottom:6px; }
        .jh-sidebar-logo-icon { width:36px; height:36px; border-radius:8px; background:linear-gradient(135deg,#1a56db,#6c47ff); display:flex; align-items:center; justify-content:center; font-size:1.1rem; box-shadow:0 4px 12px rgba(26,86,219,0.4); }
        .jh-sidebar-title { font-size:1rem; font-weight:700; color:white; }
        .jh-sidebar-sub { font-size:0.68rem; color:rgba(212,175,55,0.7); letter-spacing:0.08em; text-transform:uppercase; }
        .jh-nav { padding:16px 12px; flex:1; overflow-y:auto; }
        .jh-nav-label { font-size:0.6rem; letter-spacing:0.15em; text-transform:uppercase; color:rgba(255,255,255,0.25); padding:0 8px; margin-bottom:8px; margin-top:4px; }
        .jh-nav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; margin-bottom:4px; text-decoration:none; color:rgba(255,255,255,0.55); font-size:0.88rem; font-weight:500; transition:all 0.2s; }
        .jh-nav-item:hover { background:rgba(255,255,255,0.07); color:white; }
        .jh-nav-item.active { background:linear-gradient(135deg,rgba(26,86,219,0.4),rgba(108,71,255,0.3)); color:white; border:1px solid rgba(108,71,255,0.3); box-shadow:0 4px 12px rgba(26,86,219,0.2); }
        .jh-sidebar-user { padding:14px 16px; margin:0 12px 16px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:10px; display:flex; align-items:center; gap:10px; }
        .jh-avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,#6c47ff,#1a56db); display:flex; align-items:center; justify-content:center; font-size:0.9rem; font-weight:700; color:white; flex-shrink:0; }
        .jh-user-name { font-size:0.82rem; font-weight:600; color:white; }
        .jh-user-roll { font-size:0.65rem; color:rgba(212,175,55,0.7); letter-spacing:0.05em; }
        .jh-logout-btn { background:none; border:none; color:rgba(255,255,255,0.3); cursor:pointer; font-size:1rem; padding:4px; transition:color 0.2s; margin-left:auto; }
        .jh-logout-btn:hover { color:#e53e3e; }
      `}</style>
      <div className="jh-sidebar">
        <div className="jh-sidebar-header">
          <div className="jh-sidebar-logo">
            <div className="jh-sidebar-logo-icon">🎓</div>
            <div><div className="jh-sidebar-title">Result Portal</div></div>
          </div>
          <div className="jh-sidebar-sub">Jamia Hamdard · BCA</div>
        </div>
        <nav className="jh-nav">
          <div className="jh-nav-label">Menu</div>
          <Link className="jh-nav-item active" to="/dashboard"><span>📊</span> Dashboard</Link>
          <div className="jh-nav-label" style={{ marginTop:12 }}>Semesters</div>
          {[1,2,3,4,5,6].map(s => (
            <Link key={s} className="jh-nav-item" to={`/result/${s}`}><span>📄</span> Semester {s}</Link>
          ))}
        </nav>
        <div className="jh-sidebar-user">
          <div className="jh-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div className="jh-user-name">{user?.name}</div>
            <div className="jh-user-roll">{user?.rollNumber}</div>
          </div>
          <button className="jh-logout-btn" onClick={() => { logout(); navigate('/login'); }}>↩</button>
        </div>
      </div>
    </>
  );
};

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [results, setResults] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resData, profData] = await Promise.all([getMyResults(), getProfile()]);
        setResults(resData.data.results);
        setProfile(profData.data.student);
      } catch { toast.error('Failed to load data'); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const avgSgpa = results.length > 0
    ? (results.reduce((s, r) => s + r.sgpa, 0) / results.length).toFixed(2)
    : '—';
  const totalPass = results.filter(r => r.result === 'Pass').length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }
        @keyframes wave { 0%,100%{transform:rotate(0deg);}25%{transform:rotate(20deg);}75%{transform:rotate(-10deg);} }

        .jh-layout { display:flex; min-height:100vh; background:#060d20; font-family:'Outfit',sans-serif; }
        .jh-main { flex:1; overflow-y:auto; padding:28px 32px; }

        .jh-page-header { margin-bottom:28px; animation:fadeInUp 0.5s ease-out; }
        .jh-welcome { font-family:'Sora',sans-serif; font-size:1.9rem; font-weight:800; color:white; margin-bottom:4px; display:flex; align-items:center; gap:10px; }
        .jh-wave { display:inline-block; animation:wave 1.5s ease-in-out infinite; }
        .jh-page-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }
        .jh-gold-line { width:48px; height:2px; margin-top:10px; background:linear-gradient(90deg,#d4af37,transparent); border-radius:2px; }

        /* Stat Cards */
        .jh-stats-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:16px; margin-bottom:24px; animation:fadeInUp 0.5s ease-out 0.1s both; }
        .jh-stat-card { border-radius:12px; padding:20px; display:flex; align-items:center; gap:14px; transition:all 0.25s; border:1px solid; }
        .jh-stat-card:hover { transform:translateY(-4px); }
        .jh-stat-icon { width:48px; height:48px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1.4rem; flex-shrink:0; }
        .jh-stat-value { font-size:1.7rem; font-weight:800; font-family:'Sora',sans-serif; color:white; line-height:1; }
        .jh-stat-label { font-size:0.75rem; color:rgba(255,255,255,0.45); margin-top:4px; font-weight:500; }

        /* Card */
        .jh-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:24px; backdrop-filter:blur(10px); animation:fadeInUp 0.5s ease-out 0.2s both; }
        .jh-card-title { font-size:0.95rem; font-weight:700; color:white; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
        .jh-card-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.07); }

        /* Table */
        .jh-table-wrap { overflow-x:auto; }
        .jh-table { width:100%; border-collapse:collapse; font-size:0.88rem; }
        .jh-table thead { background:transparent !important; }
        .jh-table thead tr { border-bottom:1px solid rgba(255,255,255,0.08); }
        .jh-table th { padding:10px 14px; text-align:left; font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:0.08em; white-space:nowrap; background:transparent !important; }
        .jh-table td { padding:14px; border-bottom:1px solid rgba(255,255,255,0.04); color:rgba(255,255,255,0.8); vertical-align:middle; }
        .jh-table tbody tr { transition:background 0.15s; }
        .jh-table tbody tr:hover { background:rgba(255,255,255,0.03); }
        .jh-table tbody tr:last-child td { border-bottom:none; }

        .jh-sem-label { font-weight:700; color:white; }
        .jh-sem-badge { background:rgba(108,71,255,0.2); color:#a78bfa; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; border:1px solid rgba(108,71,255,0.3); }
        .jh-sgpa-val { font-weight:800; color:#60a5fa; font-family:'Sora',sans-serif; font-size:1rem; }
        .jh-pass-badge { background:rgba(14,163,113,0.2); color:#34d399; padding:3px 12px; border-radius:20px; font-size:0.75rem; font-weight:700; border:1px solid rgba(14,163,113,0.3); }
        .jh-fail-badge { background:rgba(229,62,62,0.2); color:#f87171; padding:3px 12px; border-radius:20px; font-size:0.75rem; font-weight:700; border:1px solid rgba(229,62,62,0.3); }
        .jh-view-btn { background:rgba(26,86,219,0.15); border:1px solid rgba(26,86,219,0.3); color:#60a5fa; padding:6px 14px; border-radius:6px; text-decoration:none; font-size:0.8rem; font-weight:600; font-family:'Outfit',sans-serif; transition:all 0.2s; display:inline-block; }
        .jh-view-btn:hover { background:rgba(26,86,219,0.3); transform:translateX(2px); }

        /* Empty state */
        .jh-empty { text-align:center; padding:52px 20px; }
        .jh-empty-icon { font-size:3rem; margin-bottom:14px; opacity:0.5; }
        .jh-empty-text { color:rgba(255,255,255,0.3); font-size:0.9rem; }

        .jh-spinner { width:36px; height:36px; border-radius:50%; border:3px solid rgba(255,255,255,0.1); border-top-color:#1a56db; animation:spin 0.8s linear infinite; margin:60px auto; }
      `}</style>

      <div className="jh-layout">
        <Sidebar user={user} logout={logout} />

        <main className="jh-main">
          {/* Header */}
          <div className="jh-page-header">
            <div className="jh-welcome">
              Welcome, {user?.name?.split(' ')[0]}!
              <span className="jh-wave">👋</span>
            </div>
            <div className="jh-page-sub">Jamia Hamdard University · Your Academic Overview</div>
            <div className="jh-gold-line" />
          </div>

          {loading ? <div className="jh-spinner" /> : (
            <>
              {/* Stat Cards */}
              <div className="jh-stats-grid">
                {[
                  { icon:'📄', value:results.length, label:'Results Available', color:'#1a56db', bg:'rgba(26,86,219,0.15)', border:'rgba(26,86,219,0.3)' },
                  { icon:'✅', value:totalPass, label:'Semesters Passed', color:'#0ea371', bg:'rgba(14,163,113,0.15)', border:'rgba(14,163,113,0.3)' },
                  { icon:'⭐', value:avgSgpa, label:'Average SGPA', color:'#6c47ff', bg:'rgba(108,71,255,0.15)', border:'rgba(108,71,255,0.3)' },
                  { icon:'🎓', value:'BCA', label:`Course · ${profile?.batch || 'N/A'}`, color:'#f59e0b', bg:'rgba(245,158,11,0.15)', border:'rgba(245,158,11,0.3)' },
                ].map(s => (
                  <div key={s.label} className="jh-stat-card" style={{ background:s.bg, borderColor:s.border }}>
                    <div className="jh-stat-icon" style={{ background:s.color+'25' }}>{s.icon}</div>
                    <div>
                      <div className="jh-stat-value" style={{ color:s.color }}>{s.value}</div>
                      <div className="jh-stat-label">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Results Table */}
              <div className="jh-card">
                <div className="jh-card-title">📋 Semester-wise Results</div>
                {results.length === 0 ? (
                  <div className="jh-empty">
                    <div className="jh-empty-icon">📭</div>
                    <div className="jh-empty-text">No results published yet. Check back later.</div>
                  </div>
                ) : (
                  <div className="jh-table-wrap">
                    <table className="jh-table">
                      <thead>
                        <tr>
                          <th>Semester</th>
                          <th>Exam</th>
                          <th>Percentage</th>
                          <th>SGPA</th>
                          <th>Division</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map(r => (
                          <tr key={r._id}>
                            <td><span className="jh-sem-badge">Semester {r.semester}</span></td>
                            <td style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.85rem' }}>{r.examMonth} {r.examYear}</td>
                            <td style={{ color:'rgba(255,255,255,0.8)' }}>{r.percentage}%</td>
                            <td><span className="jh-sgpa-val">{r.sgpa}</span></td>
                            <td style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.85rem' }}>{r.division}</td>
                            <td>
                              <span className={r.result === 'Pass' ? 'jh-pass-badge' : 'jh-fail-badge'}>
                                {r.result === 'Pass' ? '✅ Pass' : '❌ Fail'}
                              </span>
                            </td>
                            <td>
                              <Link to={`/result/${r.semester}`} className="jh-view-btn">View →</Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}