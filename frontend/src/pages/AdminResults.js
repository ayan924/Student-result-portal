import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAllResults, addResult, deleteResult, togglePublish } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = ({ user, logout }) => {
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
        .jh-nav { padding:16px 12px; flex:1; }
        .jh-nav-label { font-size:0.6rem; letter-spacing:0.15em; text-transform:uppercase; color:rgba(255,255,255,0.25); padding:0 8px; margin-bottom:8px; }
        .jh-nav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; margin-bottom:4px; text-decoration:none; color:rgba(255,255,255,0.55); font-size:0.88rem; font-weight:500; transition:all 0.2s; }
        .jh-nav-item:hover { background:rgba(255,255,255,0.07); color:white; }
        .jh-nav-item.active { background:linear-gradient(135deg,rgba(26,86,219,0.4),rgba(108,71,255,0.3)); color:white; border:1px solid rgba(108,71,255,0.3); box-shadow:0 4px 12px rgba(26,86,219,0.2); }
        .jh-sidebar-user { padding:14px 16px; margin:0 12px 16px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:10px; display:flex; align-items:center; gap:10px; }
        .jh-avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,#6c47ff,#1a56db); display:flex; align-items:center; justify-content:center; font-size:0.9rem; font-weight:700; color:white; flex-shrink:0; }
        .jh-user-name { font-size:0.82rem; font-weight:600; color:white; }
        .jh-user-role { font-size:0.65rem; color:rgba(212,175,55,0.7); text-transform:uppercase; letter-spacing:0.08em; }
        .jh-logout-btn { background:none; border:none; color:rgba(255,255,255,0.3); cursor:pointer; font-size:1rem; padding:4px; transition:color 0.2s; margin-left:auto; }
        .jh-logout-btn:hover { color:#e53e3e; }
      `}</style>
      <div className="jh-sidebar">
        <div className="jh-sidebar-header">
          <div className="jh-sidebar-logo">
            <div className="jh-sidebar-logo-icon">🛡️</div>
            <div><div className="jh-sidebar-title">Admin Panel</div></div>
          </div>
          <div className="jh-sidebar-sub">Jamia Hamdard · BCA Portal</div>
        </div>
        <nav className="jh-nav">
          <div className="jh-nav-label">Main Menu</div>
          <Link className="jh-nav-item" to="/admin/dashboard"><span>📊</span> Dashboard</Link>
          <Link className="jh-nav-item" to="/admin/students"><span>👥</span> Students</Link>
          <Link className="jh-nav-item active" to="/admin/results"><span>📄</span> Results</Link>
          <Link className="jh-nav-item" to="/admin/upload-csv"><span>📤</span> Upload CSV</Link>
        </nav>
        <div className="jh-sidebar-user">
          <div className="jh-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div className="jh-user-name">{user?.name}</div>
            <div className="jh-user-role">{user?.role}</div>
          </div>
          <button className="jh-logout-btn" onClick={() => { logout(); navigate('/admin/login'); }}>↩</button>
        </div>
      </div>
    </>
  );
};

const emptySubject = () => ({ subjectCode:'', subjectName:'', maxMarks:100, marksObtained:0, practicalMarks:0, internalMarks:0, credits:4 });

export default function AdminResults() {
  const { user, logout } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ rollNumber:'', semester:1, examYear:new Date().getFullYear(), examMonth:'May/June', subjects:[emptySubject()] });

  const fetchResults = async () => {
    try { const res = await getAllResults(); setResults(res.data.results); }
    catch { toast.error('Failed to load results'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchResults(); }, []);

  const addSubjectRow = () => setForm({ ...form, subjects:[...form.subjects, emptySubject()] });
  const removeSubjectRow = (i) => setForm({ ...form, subjects:form.subjects.filter((_,idx) => idx !== i) });
  const updateSubject = (i, field, val) => {
    const subs = [...form.subjects];
    subs[i] = { ...subs[i], [field]:val };
    setForm({ ...form, subjects:subs });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addResult({ ...form, semester:parseInt(form.semester), examYear:parseInt(form.examYear) });
      toast.success('Result added!');
      setShowForm(false);
      setForm({ rollNumber:'', semester:1, examYear:new Date().getFullYear(), examMonth:'May/June', subjects:[emptySubject()] });
      fetchResults();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add result'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this result?')) return;
    try { await deleteResult(id); toast.success('Deleted!'); fetchResults(); }
    catch { toast.error('Failed to delete'); }
  };

  const handleToggle = async (id) => {
    try { await togglePublish(id); toast.success('Status updated!'); fetchResults(); }
    catch { toast.error('Failed to update'); }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }

        .jh-layout { display:flex; min-height:100vh; background:#060d20; font-family:'Outfit',sans-serif; }
        .jh-main { flex:1; overflow-y:auto; padding:28px 32px; }

        .jh-page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:28px; animation:fadeInUp 0.5s ease-out; }
        .jh-page-title { font-family:'Sora',sans-serif; font-size:1.7rem; font-weight:800; color:white; margin-bottom:4px; display:flex; align-items:center; gap:10px; }
        .jh-page-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }
        .jh-gold-line { width:48px; height:2px; margin-top:10px; background:linear-gradient(90deg,#d4af37,transparent); border-radius:2px; }
        .jh-count-badge { background:rgba(14,163,113,0.2); color:#34d399; padding:2px 12px; border-radius:20px; font-size:0.72rem; font-weight:600; border:1px solid rgba(14,163,113,0.3); }

        .jh-add-btn { padding:10px 22px; border-radius:8px; border:none; cursor:pointer; font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif; background:linear-gradient(135deg,#1a56db,#2563eb); color:white; box-shadow:0 4px 14px rgba(26,86,219,0.35); transition:all 0.2s; }
        .jh-add-btn:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(26,86,219,0.5); }
        .jh-cancel-btn { padding:10px 22px; border-radius:8px; border:1px solid rgba(229,62,62,0.4); cursor:pointer; font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif; background:rgba(229,62,62,0.1); color:#e53e3e; transition:all 0.2s; }
        .jh-cancel-btn:hover { background:rgba(229,62,62,0.2); }

        .jh-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:24px; backdrop-filter:blur(10px); margin-bottom:20px; animation:fadeInUp 0.5s ease-out 0.1s both; }
        .jh-card-title { font-size:0.95rem; font-weight:700; color:white; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
        .jh-card-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.07); }

        /* Form styles */
        .jh-form-top { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:24px; }
        .jh-form-group { display:flex; flex-direction:column; gap:6px; }
        .jh-label { font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.07em; }
        .jh-input { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:8px; padding:10px 14px; color:white; font-size:0.88rem; font-family:'Outfit',sans-serif; transition:all 0.2s; outline:none; }
        .jh-input:focus { border-color:rgba(26,86,219,0.6); background:rgba(26,86,219,0.08); box-shadow:0 0 0 3px rgba(26,86,219,0.15); }
        .jh-input::placeholder { color:rgba(255,255,255,0.25); }
        .jh-select { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:8px; padding:10px 14px; color:white; font-size:0.88rem; font-family:'Outfit',sans-serif; outline:none; cursor:pointer; }
        .jh-select option { background:#0d1540; color:white; }

        /* Subject rows */
        .jh-subjects-title { font-size:0.8rem; font-weight:700; color:rgba(255,255,255,0.5); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:12px; }
        .jh-subject-row { display:grid; grid-template-columns:repeat(7,1fr) 36px; gap:10px; margin-bottom:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); padding:14px; border-radius:10px; align-items:end; }
        .jh-subject-input { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:6px; padding:8px 10px; color:white; font-size:0.82rem; font-family:'Outfit',sans-serif; outline:none; width:100%; transition:border 0.2s; }
        .jh-subject-input:focus { border-color:rgba(26,86,219,0.5); }
        .jh-subject-input::placeholder { color:rgba(255,255,255,0.2); }
        .jh-remove-btn { background:rgba(229,62,62,0.1); border:1px solid rgba(229,62,62,0.2); color:#f87171; border-radius:6px; cursor:pointer; font-size:0.8rem; height:36px; width:36px; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
        .jh-remove-btn:hover { background:rgba(229,62,62,0.25); }
        .jh-remove-btn:disabled { opacity:0.3; cursor:not-allowed; }
        .jh-add-subject-btn { background:rgba(255,255,255,0.06); border:1px dashed rgba(255,255,255,0.2); color:rgba(255,255,255,0.5); border-radius:8px; padding:9px 18px; cursor:pointer; font-size:0.82rem; font-family:'Outfit',sans-serif; transition:all 0.2s; margin-bottom:20px; }
        .jh-add-subject-btn:hover { background:rgba(255,255,255,0.1); color:white; border-color:rgba(255,255,255,0.35); }
        .jh-form-actions { display:flex; gap:12px; }
        .jh-submit-btn { padding:10px 24px; border-radius:8px; border:none; cursor:pointer; background:linear-gradient(135deg,#0ea371,#059669); color:white; font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif; box-shadow:0 4px 14px rgba(14,163,113,0.35); transition:all 0.2s; }
        .jh-submit-btn:hover { transform:translateY(-2px); }

        /* Table */
        .jh-table-wrap { overflow-x:auto; }
        .jh-table { width:100%; border-collapse:collapse; font-size:0.87rem; }
        .jh-table thead { background: transparent !important; }
        .jh-table thead tr { border-bottom:1px solid rgba(255,255,255,0.08); }
        .jh-table th { padding:10px 14px; text-align:left; font-size:0.7rem; font-weight:600; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:0.08em; white-space:nowrap; background: transparent !important;  }
        .jh-table td { padding:14px; border-bottom:1px solid rgba(255,255,255,0.04); color:rgba(255,255,255,0.8); vertical-align:middle; }
        .jh-table tbody tr:hover { background:rgba(255,255,255,0.03); }
        .jh-table tbody tr:last-child td { border-bottom:none; }

        .jh-roll-badge { background:rgba(26,86,219,0.2); color:#60a5fa; padding:3px 10px; border-radius:5px; font-size:0.78rem; font-weight:700; font-family:monospace; border:1px solid rgba(26,86,219,0.3); }
        .jh-sem-badge { background:rgba(108,71,255,0.2); color:#a78bfa; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; border:1px solid rgba(108,71,255,0.3); }
        .jh-pass-badge { background:rgba(14,163,113,0.2); color:#34d399; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:700; border:1px solid rgba(14,163,113,0.3); }
        .jh-fail-badge { background:rgba(229,62,62,0.2); color:#f87171; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:700; border:1px solid rgba(229,62,62,0.3); }
        .jh-pub-badge { background:rgba(14,163,113,0.15); color:#34d399; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; border:1px solid rgba(14,163,113,0.25); }
        .jh-unpub-badge { background:rgba(245,158,11,0.15); color:#fbbf24; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; border:1px solid rgba(245,158,11,0.25); }
        .jh-sgpa-val { font-weight:700; color:#60a5fa; font-family:'Sora',sans-serif; }
        .jh-pct-val { color:rgba(255,255,255,0.7); }

        .jh-toggle-btn { background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.25); color:#fbbf24; padding:5px 12px; border-radius:6px; cursor:pointer; font-size:0.75rem; font-weight:600; font-family:'Outfit',sans-serif; transition:all 0.2s; }
        .jh-toggle-btn:hover { background:rgba(245,158,11,0.2); }
        .jh-del-btn { background:rgba(229,62,62,0.1); border:1px solid rgba(229,62,62,0.25); color:#f87171; padding:5px 10px; border-radius:6px; cursor:pointer; font-size:0.78rem; font-weight:600; font-family:'Outfit',sans-serif; transition:all 0.2s; }
        .jh-del-btn:hover { background:rgba(229,62,62,0.25); }
        .jh-action-cell { display:flex; gap:6px; align-items:center; }

        .jh-empty { text-align:center; padding:48px; color:rgba(255,255,255,0.25); font-size:0.9rem; }
        .jh-spinner { width:36px; height:36px; border-radius:50%; border:3px solid rgba(255,255,255,0.1); border-top-color:#1a56db; animation:spin 0.8s linear infinite; margin:60px auto; }
      `}</style>

      <div className="jh-layout">
        <AdminSidebar user={user} logout={logout} />

        <main className="jh-main">
          {/* Header */}
          <div className="jh-page-header">
            <div>
              <div className="jh-page-title">
                📄 Results
                <span className="jh-count-badge">{results.length} total</span>
              </div>
              <div className="jh-page-sub">Jamia Hamdard University · BCA Semester Results</div>
              <div className="jh-gold-line" />
            </div>
            <button className={showForm ? 'jh-cancel-btn' : 'jh-add-btn'} onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancel' : '＋ Add Result'}
            </button>
          </div>

          {/* Add Form */}
          {showForm && (
            <div className="jh-card">
              <div className="jh-card-title">➕ Add New Result</div>
              <form onSubmit={handleAdd}>
                <div className="jh-form-top">
                  <div className="jh-form-group">
                    <label className="jh-label">Roll Number</label>
                    <input className="jh-input" placeholder="BCA2022001" value={form.rollNumber}
                      onChange={e => setForm({ ...form, rollNumber:e.target.value })} required />
                  </div>
                  <div className="jh-form-group">
                    <label className="jh-label">Semester</label>
                    <select className="jh-select" value={form.semester} onChange={e => setForm({ ...form, semester:e.target.value })}>
                      {[1,2,3,4,5,6].map(s => <option key={s} value={s}>Semester {s}</option>)}
                    </select>
                  </div>
                  <div className="jh-form-group">
                    <label className="jh-label">Exam Year</label>
                    <input className="jh-input" type="number" value={form.examYear}
                      onChange={e => setForm({ ...form, examYear:e.target.value })} required />
                  </div>
                  <div className="jh-form-group">
                    <label className="jh-label">Exam Month</label>
                    <select className="jh-select" value={form.examMonth} onChange={e => setForm({ ...form, examMonth:e.target.value })}>
                      <option>May/June</option><option>Nov/Dec</option>
                    </select>
                  </div>
                </div>

                <div className="jh-subjects-title">📚 Subjects</div>
                {form.subjects.map((sub, i) => (
                  <div key={i} className="jh-subject-row">
                    {[
                      ['subjectCode','Code','CS101'],
                      ['subjectName','Subject Name','Programming in C'],
                      ['maxMarks','Max Marks','100','number'],
                      ['marksObtained','Theory','0','number'],
                      ['practicalMarks','Practical','0','number'],
                      ['internalMarks','Internal','0','number'],
                      ['credits','Credits','4','number'],
                    ].map(([field, label, placeholder, type]) => (
                      <div key={field}>
                        <div className="jh-label" style={{ marginBottom:5 }}>{label}</div>
                        <input className="jh-subject-input" type={type||'text'} placeholder={placeholder}
                          value={sub[field]} onChange={e => updateSubject(i, field, type==='number' ? parseInt(e.target.value)||0 : e.target.value)} required />
                      </div>
                    ))}
                    <button type="button" className="jh-remove-btn" onClick={() => removeSubjectRow(i)} disabled={form.subjects.length===1}>✕</button>
                  </div>
                ))}

                <button type="button" className="jh-add-subject-btn" onClick={addSubjectRow}>＋ Add Subject Row</button>

                <div className="jh-form-actions">
                  <button type="submit" className="jh-submit-btn">✅ Save Result</button>
                  <button type="button" className="jh-cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* Results Table */}
          <div className="jh-card">
            <div className="jh-card-title">📋 All Results</div>
            {loading ? <div className="jh-spinner" /> : (
              <div className="jh-table-wrap">
                <table className="jh-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Roll No.</th>
                      <th>Semester</th>
                      <th>Exam</th>
                      <th>Percentage</th>
                      <th>SGPA</th>
                      <th>Result</th>
                      <th>Published</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map(r => (
                      <tr key={r._id}>
                        <td style={{ fontWeight:600, color:'white' }}>{r.student?.name || 'N/A'}</td>
                        <td><span className="jh-roll-badge">{r.rollNumber}</span></td>
                        <td><span className="jh-sem-badge">Sem {r.semester}</span></td>
                        <td style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.4)' }}>{r.examMonth} {r.examYear}</td>
                        <td className="jh-pct-val">{r.percentage}%</td>
                        <td><span className="jh-sgpa-val">{r.sgpa}</span></td>
                        <td>
                          <span className={r.result === 'Pass' ? 'jh-pass-badge' : 'jh-fail-badge'}>
                            {r.result === 'Pass' ? '✅ Pass' : '❌ Fail'}
                          </span>
                        </td>
                        <td>
                          <span className={r.isPublished ? 'jh-pub-badge' : 'jh-unpub-badge'}>
                            {r.isPublished ? '🟢 Live' : '⏸ Hidden'}
                          </span>
                        </td>
                        <td>
                          <div className="jh-action-cell">
                            <button className="jh-toggle-btn" onClick={() => handleToggle(r._id)}>
                              {r.isPublished ? 'Unpublish' : 'Publish'}
                            </button>
                            <button className="jh-del-btn" onClick={() => handleDelete(r._id)}>🗑</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {results.length === 0 && (
                      <tr><td colSpan={9} className="jh-empty">No results yet 📄</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}