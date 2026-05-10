import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';
import { getDashboardStats } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = ({ user, logout }) => {
  const navigate = useNavigate();
  return (
    <>
      <style>{`
        .jh-sidebar {
          width: 240px; min-height: 100vh; flex-shrink: 0;
          background: linear-gradient(180deg, #0a0f2c 0%, #0d1540 60%, #0a1128 100%);
          border-right: 1px solid rgba(212,175,55,0.15);
          display: flex; flex-direction: column;
          font-family: 'Outfit', sans-serif;
          position: sticky; top: 0; height: 100vh;
        }
        .jh-sidebar-header {
          padding: 24px 20px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .jh-sidebar-logo {
          display: flex; align-items: center; gap: 10px; margin-bottom: 6px;
        }
        .jh-sidebar-logo-icon {
          width: 36px; height: 36px; border-radius: 8px;
          background: linear-gradient(135deg, #1a56db, #6c47ff);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem; box-shadow: 0 4px 12px rgba(26,86,219,0.4);
        }
        .jh-sidebar-title { font-size: 1rem; font-weight: 700; color: white; }
        .jh-sidebar-sub { font-size: 0.68rem; color: rgba(212,175,55,0.7); letter-spacing: 0.08em; text-transform: uppercase; }
        .jh-nav { padding: 16px 12px; flex: 1; }
        .jh-nav-label {
          font-size: 0.6rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(255,255,255,0.25); padding: 0 8px; margin-bottom: 8px; margin-top: 4px;
        }
        .jh-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px; border-radius: 8px; margin-bottom: 4px;
          text-decoration: none; color: rgba(255,255,255,0.55);
          font-size: 0.88rem; font-weight: 500; transition: all 0.2s;
        }
        .jh-nav-item:hover { background: rgba(255,255,255,0.07); color: white; }
        .jh-nav-item.active {
          background: linear-gradient(135deg, rgba(26,86,219,0.4), rgba(108,71,255,0.3));
          color: white; border: 1px solid rgba(108,71,255,0.3);
          box-shadow: 0 4px 12px rgba(26,86,219,0.2);
        }
        .jh-nav-icon { font-size: 1rem; width: 20px; text-align: center; }
        .jh-sidebar-user {
          padding: 14px 16px; margin: 0 12px 16px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; display: flex; align-items: center; gap: 10px;
        }
        .jh-avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: linear-gradient(135deg, #6c47ff, #1a56db);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem; font-weight: 700; color: white; flex-shrink: 0;
        }
        .jh-user-name { font-size: 0.82rem; font-weight: 600; color: white; }
        .jh-user-role { font-size: 0.65rem; color: rgba(212,175,55,0.7); text-transform: uppercase; letter-spacing: 0.08em; }
        .jh-logout-btn {
          background: none; border: none; color: rgba(255,255,255,0.3);
          cursor: pointer; font-size: 1rem; padding: 4px;
          transition: color 0.2s; margin-left: auto;
        }
        .jh-logout-btn:hover { color: #e53e3e; }
      `}</style>
      <div className="jh-sidebar">
        <div className="jh-sidebar-header">
          <div className="jh-sidebar-logo">
            <div className="jh-sidebar-logo-icon">🛡️</div>
            <div>
              <div className="jh-sidebar-title">Admin Panel</div>
            </div>
          </div>
          <div className="jh-sidebar-sub">Jamia Hamdard · BCA Portal</div>
        </div>

        <nav className="jh-nav">
          <div className="jh-nav-label">Main Menu</div>
          <Link className="jh-nav-item active" to="/admin/dashboard">
            <span className="jh-nav-icon">📊</span> Dashboard
          </Link>
          <Link className="jh-nav-item" to="/admin/students">
            <span className="jh-nav-icon">👥</span> Students
          </Link>
          <Link className="jh-nav-item" to="/admin/results">
            <span className="jh-nav-icon">📄</span> Results
          </Link>
          <Link className="jh-nav-item" to="/admin/upload-csv">
            <span className="jh-nav-icon">📤</span> Upload CSV
          </Link>
        </nav>

        <div className="jh-sidebar-user">
          <div className="jh-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="jh-user-name">{user?.name}</div>
            <div className="jh-user-role">{user?.role}</div>
          </div>
          <button className="jh-logout-btn" onClick={() => { logout(); navigate('/admin/login'); }} title="Logout">↩</button>
        </div>
      </div>
    </>
  );
};

// Custom Tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#0d1540', border: '1px solid rgba(212,175,55,0.3)',
        borderRadius: 8, padding: '10px 14px', fontFamily: 'Outfit, sans-serif', fontSize: '0.82rem'
      }}>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.fill, fontWeight: 600 }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data.stats))
      .catch(() => toast.error('Failed to load stats'))
      .finally(() => setLoading(false));
  }, []);

  const COLORS = ['#0ea371', '#e53e3e'];

  const statCards = stats ? [
    { label: 'Total Students', value: stats.totalStudents, icon: '👥', color: '#1a56db', bg: 'rgba(26,86,219,0.15)', border: 'rgba(26,86,219,0.3)' },
    { label: 'Published Results', value: stats.publishedResults, icon: '📄', color: '#0ea371', bg: 'rgba(14,163,113,0.15)', border: 'rgba(14,163,113,0.3)' },
    { label: 'Pass Rate', value: `${stats.passRate}%`, icon: '✅', color: '#6c47ff', bg: 'rgba(108,71,255,0.15)', border: 'rgba(108,71,255,0.3)' },
    { label: 'Avg Percentage', value: `${stats.avgPercentage}%`, icon: '📈', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)' },
    { label: 'Avg SGPA', value: stats.avgSgpa, icon: '⭐', color: '#22d3ee', bg: 'rgba(34,211,238,0.15)', border: 'rgba(34,211,238,0.3)' },
    { label: 'Failed Count', value: stats.failCount, icon: '❌', color: '#e53e3e', bg: 'rgba(229,62,62,0.15)', border: 'rgba(229,62,62,0.3)' },
  ] : [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .jh-layout {
          display: flex; min-height: 100vh;
          background: #060d20;
          font-family: 'Outfit', sans-serif;
        }
        .jh-main { flex: 1; overflow-y: auto; padding: 28px 32px; }

        .jh-page-header {
          margin-bottom: 28px;
          animation: fadeInUp 0.5s ease-out;
        }
        .jh-page-title {
          font-family: 'Sora', sans-serif;
          font-size: 1.7rem; font-weight: 800; color: white; margin-bottom: 4px;
        }
        .jh-page-sub { font-size: 0.85rem; color: rgba(255,255,255,0.4); }
        .jh-gold-line {
          width: 48px; height: 2px; margin-top: 10px;
          background: linear-gradient(90deg, #d4af37, transparent);
          border-radius: 2px;
        }

        .jh-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px; margin-bottom: 24px;
          animation: fadeInUp 0.5s ease-out 0.1s both;
        }
        .jh-stat-card {
          border-radius: 12px; padding: 20px;
          display: flex; align-items: center; gap: 14px;
          transition: all 0.25s; cursor: default;
          border: 1px solid;
        }
        .jh-stat-card:hover { transform: translateY(-4px); }
        .jh-stat-icon {
          width: 48px; height: 48px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem; flex-shrink: 0;
        }
        .jh-stat-value {
          font-size: 1.6rem; font-weight: 800;
          font-family: 'Sora', sans-serif; color: white; line-height: 1;
        }
        .jh-stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.45); margin-top: 4px; font-weight: 500; }

        .jh-charts-grid {
          display: grid; grid-template-columns: 3fr 2fr;
          gap: 20px; margin-bottom: 20px;
          animation: fadeInUp 0.5s ease-out 0.2s both;
        }
        .jh-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px; padding: 24px;
          backdrop-filter: blur(10px);
        }
        .jh-card-title {
          font-size: 0.95rem; font-weight: 700; color: white;
          margin-bottom: 20px; display: flex; align-items: center; gap: 8px;
        }
        .jh-card-title::after {
          content: ''; flex: 1; height: 1px;
          background: rgba(255,255,255,0.07);
        }

        .jh-legend { display: flex; gap: 20px; justify-content: center; margin-top: 12px; }
        .jh-legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: rgba(255,255,255,0.6); }
        .jh-legend-dot { width: 10px; height: 10px; border-radius: 3px; }

        .jh-actions-grid {
          display: flex; gap: 12px; flex-wrap: wrap;
          animation: fadeInUp 0.5s ease-out 0.3s both;
        }
        .jh-action-btn {
          padding: 11px 22px; border-radius: 8px;
          font-size: 0.85rem; font-weight: 600;
          text-decoration: none; display: inline-flex;
          align-items: center; gap: 8px; transition: all 0.2s;
          font-family: 'Outfit', sans-serif;
        }
        .jh-btn-blue {
          background: linear-gradient(135deg, #1a56db, #2563eb);
          color: white; box-shadow: 0 4px 14px rgba(26,86,219,0.35);
        }
        .jh-btn-blue:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(26,86,219,0.5); }
        .jh-btn-green {
          background: linear-gradient(135deg, #0ea371, #059669);
          color: white; box-shadow: 0 4px 14px rgba(14,163,113,0.35);
        }
        .jh-btn-green:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(14,163,113,0.5); }
        .jh-btn-outline {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.8);
          border: 1px solid rgba(255,255,255,0.15);
        }
        .jh-btn-outline:hover { background: rgba(255,255,255,0.12); transform: translateY(-2px); }

        .jh-spinner {
          width: 36px; height: 36px; border-radius: 50%;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: #1a56db;
          animation: spin 0.8s linear infinite;
          margin: 80px auto;
        }
      `}</style>

      <div className="jh-layout">
        <AdminSidebar user={user} logout={logout} />

        <main className="jh-main">

          {/* Header */}
          <div className="jh-page-header">
            <div className="jh-page-title">📊 Admin Dashboard</div>
            <div className="jh-page-sub">Jamia Hamdard University · BCA Result Portal Overview</div>
            <div className="jh-gold-line" />
          </div>

          {loading ? <div className="jh-spinner" /> : stats && (
            <>
              {/* Stat Cards */}
              <div className="jh-stats-grid">
                {statCards.map(s => (
                  <div key={s.label} className="jh-stat-card" style={{ background: s.bg, borderColor: s.border }}>
                    <div className="jh-stat-icon" style={{ background: s.color + '25' }}>{s.icon}</div>
                    <div>
                      <div className="jh-stat-value" style={{ color: s.color }}>{s.value}</div>
                      <div className="jh-stat-label">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="jh-charts-grid">
                {/* Bar Chart */}
                <div className="jh-card">
                  <div className="jh-card-title">📈 Semester-wise Pass / Fail</div>
                  <ResponsiveContainer width="100%" height={230}>
                    <BarChart data={stats.semesterStats.map(s => ({
                      name: `Sem ${s._id}`, pass: s.pass, fail: s.total - s.pass
                    }))} barCategoryGap="35%">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                      <Bar dataKey="pass" fill="#0ea371" name="Pass" radius={[5, 5, 0, 0]} />
                      <Bar dataKey="fail" fill="#e53e3e" name="Fail" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="jh-legend">
                    {[['#0ea371', 'Pass'], ['#e53e3e', 'Fail']].map(([c, l]) => (
                      <div key={l} className="jh-legend-item">
                        <div className="jh-legend-dot" style={{ background: c }} />{l}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="jh-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="jh-card-title" style={{ alignSelf: 'stretch' }}>🥧 Overall Pass/Fail</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={[{ name: 'Pass', value: stats.passCount }, { name: 'Fail', value: stats.failCount }]}
                        cx="50%" cy="50%" outerRadius={85} innerRadius={45}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                        labelLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                      >
                        {COLORS.map((color, i) => <Cell key={i} fill={color} stroke="none" />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="jh-legend">
                    {[['#0ea371', 'Pass'], ['#e53e3e', 'Fail']].map(([c, l]) => (
                      <div key={l} className="jh-legend-item">
                        <div className="jh-legend-dot" style={{ background: c }} />{l}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="jh-card">
                <div className="jh-card-title">⚡ Quick Actions</div>
                <div className="jh-actions-grid">
                  <Link to="/admin/students" className="jh-action-btn jh-btn-blue">👥 Manage Students</Link>
                  <Link to="/admin/results" className="jh-action-btn jh-btn-green">📄 Add / View Results</Link>
                  <Link to="/admin/upload-csv" className="jh-action-btn jh-btn-outline">📤 Bulk Upload CSV</Link>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}