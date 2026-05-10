import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAllStudents, deleteStudent, addStudent } from '../utils/api';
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
        .jh-sidebar-header { padding: 24px 20px 20px; border-bottom: 1px solid rgba(255,255,255,0.07); }
        .jh-sidebar-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
        .jh-sidebar-logo-icon {
          width: 36px; height: 36px; border-radius: 8px;
          background: linear-gradient(135deg, #1a56db, #6c47ff);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem; box-shadow: 0 4px 12px rgba(26,86,219,0.4);
        }
        .jh-sidebar-title { font-size: 1rem; font-weight: 700; color: white; }
        .jh-sidebar-sub { font-size: 0.68rem; color: rgba(212,175,55,0.7); letter-spacing: 0.08em; text-transform: uppercase; }
        .jh-nav { padding: 16px 12px; flex: 1; }
        .jh-nav-label { font-size: 0.6rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(255,255,255,0.25); padding: 0 8px; margin-bottom: 8px; margin-top: 4px; }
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
        .jh-sidebar-user {
          padding: 14px 16px; margin: 0 12px 16px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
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
        .jh-logout-btn { background: none; border: none; color: rgba(255,255,255,0.3); cursor: pointer; font-size: 1rem; padding: 4px; transition: color 0.2s; margin-left: auto; }
        .jh-logout-btn:hover { color: #e53e3e; }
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
          <Link className="jh-nav-item active" to="/admin/students"><span>👥</span> Students</Link>
          <Link className="jh-nav-item" to="/admin/results"><span>📄</span> Results</Link>
          <Link className="jh-nav-item" to="/admin/upload-csv"><span>📤</span> Upload CSV</Link>
        </nav>
        <div className="jh-sidebar-user">
          <div className="jh-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="jh-user-name">{user?.name}</div>
            <div className="jh-user-role">{user?.role}</div>
          </div>
          <button className="jh-logout-btn" onClick={() => { logout(); navigate('/admin/login'); }}>↩</button>
        </div>
      </div>
    </>
  );
};

export default function AdminStudents() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ rollNumber: '', name: '', email: '', password: '', semester: 1, batch: '2022-2025', phone: '' });

  const fetchStudents = async () => {
    try { const res = await getAllStudents(); setStudents(res.data.students); }
    catch { toast.error('Failed to load students'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addStudent({ ...form, course: 'BCA' });
      toast.success('Student added!');
      setShowForm(false);
      setForm({ rollNumber: '', name: '', email: '', password: '', semester: 1, batch: '2022-2025', phone: '' });
      fetchStudents();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add student'); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
    try {
      await deleteStudent(id);
      toast.success('Student deleted');
      setStudents(students.filter(s => s._id !== id));
    } catch { toast.error('Failed to delete'); }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const avatarColors = ['#1a56db', '#6c47ff', '#0ea371', '#f59e0b', '#e53e3e', '#22d3ee'];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');
        @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }

        .jh-layout { display:flex; min-height:100vh; background:#060d20; font-family:'Outfit',sans-serif; }
        .jh-main { flex:1; overflow-y:auto; padding:28px 32px; }

        .jh-page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:28px; animation:fadeInUp 0.5s ease-out; }
        .jh-page-title { font-family:'Sora',sans-serif; font-size:1.7rem; font-weight:800; color:white; margin-bottom:4px; }
        .jh-page-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }
        .jh-gold-line { width:48px; height:2px; margin-top:10px; background:linear-gradient(90deg,#d4af37,transparent); border-radius:2px; }

        .jh-add-btn {
          padding:10px 22px; border-radius:8px; border:none; cursor:pointer;
          font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif;
          background:linear-gradient(135deg,#1a56db,#2563eb); color:white;
          box-shadow:0 4px 14px rgba(26,86,219,0.35); transition:all 0.2s; display:flex; align-items:center; gap:8px;
        }
        .jh-add-btn:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(26,86,219,0.5); }
        .jh-cancel-btn {
          padding:10px 22px; border-radius:8px; border:1px solid rgba(229,62,62,0.4); cursor:pointer;
          font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif;
          background:rgba(229,62,62,0.1); color:#e53e3e; transition:all 0.2s;
        }
        .jh-cancel-btn:hover { background:rgba(229,62,62,0.2); }

        .jh-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:24px; backdrop-filter:blur(10px); margin-bottom:20px; animation:fadeInUp 0.5s ease-out 0.1s both; }
        .jh-card-title { font-size:0.95rem; font-weight:700; color:white; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
        .jh-card-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.07); }

        /* Form */
        .jh-form-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
        .jh-form-group { display:flex; flex-direction:column; gap:6px; }
        .jh-label { font-size:0.75rem; font-weight:600; color:rgba(255,255,255,0.5); text-transform:uppercase; letter-spacing:0.06em; }
        .jh-input {
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12);
          border-radius:8px; padding:10px 14px; color:white; font-size:0.88rem;
          font-family:'Outfit',sans-serif; transition:all 0.2s; outline:none;
        }
        .jh-input:focus { border-color:rgba(26,86,219,0.6); background:rgba(26,86,219,0.08); box-shadow:0 0 0 3px rgba(26,86,219,0.15); }
        .jh-input::placeholder { color:rgba(255,255,255,0.25); }
        .jh-select {
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12);
          border-radius:8px; padding:10px 14px; color:white; font-size:0.88rem;
          font-family:'Outfit',sans-serif; outline:none; cursor:pointer;
        }
        .jh-select option { background:#0d1540; color:white; }
        .jh-form-actions { display:flex; gap:12px; margin-top:20px; }
        .jh-submit-btn {
          padding:10px 24px; border-radius:8px; border:none; cursor:pointer;
          background:linear-gradient(135deg,#0ea371,#059669); color:white;
          font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif;
          box-shadow:0 4px 14px rgba(14,163,113,0.35); transition:all 0.2s;
        }
        .jh-submit-btn:hover { transform:translateY(-2px); }

        /* Search */
        .jh-search-wrap { margin-bottom:20px; position:relative; }
        .jh-search-icon { position:absolute; left:14px; top:50%; transform:translateY(-50%); font-size:0.9rem; opacity:0.4; }
        .jh-search {
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12);
          border-radius:8px; padding:10px 14px 10px 40px; color:white; font-size:0.88rem;
          font-family:'Outfit',sans-serif; width:100%; max-width:360px; outline:none; transition:all 0.2s;
        }
        .jh-search:focus { border-color:rgba(26,86,219,0.5); background:rgba(26,86,219,0.07); }
        .jh-search::placeholder { color:rgba(255,255,255,0.3); }

        /* Table */
        .jh-table-wrap { overflow-x:auto; }
        .jh-table { width:100%; border-collapse:collapse; font-size:0.88rem; }
        .jh-table thead { background: transparent !important; }
        .jh-table thead tr { border-bottom:1px solid rgba(255,255,255,0.08); }
        .jh-table th { padding:10px 14px; text-align:left; font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:0.08em; white-space:nowrap;  background: transparent !important; }
        .jh-table td { padding:14px; border-bottom:1px solid rgba(255,255,255,0.04); color:rgba(255,255,255,0.8); vertical-align:middle; }
        .jh-table tbody tr { transition:background 0.15s; }
        .jh-table tbody tr:hover { background:rgba(255,255,255,0.03); }
        .jh-table tbody tr:last-child td { border-bottom:none; }

        .jh-roll-badge { background:rgba(26,86,219,0.2); color:#60a5fa; padding:3px 10px; border-radius:5px; font-size:0.78rem; font-weight:700; font-family:monospace; border:1px solid rgba(26,86,219,0.3);display:inline-block; white-space:nowrap; }
        .jh-name-cell { display:flex; align-items:center; gap:10px; }
        .jh-mini-avatar { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:700; color:white; flex-shrink:0; }
        .jh-sem-badge { background:rgba(108,71,255,0.2); color:#a78bfa; padding:3px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; border:1px solid rgba(108,71,255,0.3); }
        .jh-del-btn { background:rgba(229,62,62,0.1); border:1px solid rgba(229,62,62,0.25); color:#f87171; padding:6px 12px; border-radius:6px; cursor:pointer; font-size:0.78rem; font-weight:600; font-family:'Outfit',sans-serif; transition:all 0.2s; }
        .jh-del-btn:hover { background:rgba(229,62,62,0.25); transform:scale(1.05); }

        .jh-empty { text-align:center; padding:48px; color:rgba(255,255,255,0.25); font-size:0.9rem; }
        .jh-spinner { width:36px; height:36px; border-radius:50%; border:3px solid rgba(255,255,255,0.1); border-top-color:#1a56db; animation:spin 0.8s linear infinite; margin:60px auto; }
        .jh-count-badge { background:rgba(26,86,219,0.2); color:#60a5fa; padding:2px 10px; border-radius:20px; font-size:0.72rem; font-weight:600; border:1px solid rgba(26,86,219,0.3); margin-left:8px; }
      `}</style>

      <div className="jh-layout">
        <AdminSidebar user={user} logout={logout} />

        <main className="jh-main">
          {/* Header */}
          <div className="jh-page-header">
            <div>
              <div className="jh-page-title">
                👥 Students
                <span className="jh-count-badge">{students.length} total</span>
              </div>
              <div className="jh-page-sub">Jamia Hamdard University · BCA Registered Students</div>
              <div className="jh-gold-line" />
            </div>
            <button className={showForm ? 'jh-cancel-btn' : 'jh-add-btn'} onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancel' : '＋ Add Student'}
            </button>
          </div>

          {/* Add Form */}
          {showForm && (
            <div className="jh-card">
              <div className="jh-card-title">➕ Add New Student</div>
              <form onSubmit={handleAdd}>
                <div className="jh-form-grid">
                  {[
                    { key: 'name', label: 'Full Name', placeholder: 'Student full name' },
                    { key: 'rollNumber', label: 'Roll Number', placeholder: 'BCA2022001' },
                    { key: 'email', label: 'Email Address', placeholder: 'email@jamiahamdard.ac.in', type: 'email' },
                    { key: 'password', label: 'Password', placeholder: 'Min 6 characters', type: 'password' },
                    { key: 'batch', label: 'Batch Year', placeholder: '2022-2025' },
                    { key: 'phone', label: 'Phone (optional)', placeholder: 'Mobile number' },
                  ].map(f => (
                    <div className="jh-form-group" key={f.key}>
                      <label className="jh-label">{f.label}</label>
                      <input
                        className="jh-input" type={f.type || 'text'} placeholder={f.placeholder}
                        value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        required={f.key !== 'phone'}
                      />
                    </div>
                  ))}
                  <div className="jh-form-group">
                    <label className="jh-label">Current Semester</label>
                    <select className="jh-select" value={form.semester} onChange={e => setForm({ ...form, semester: parseInt(e.target.value) })}>
                      {[1,2,3,4,5,6].map(s => <option key={s} value={s}>Semester {s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="jh-form-actions">
                  <button type="submit" className="jh-submit-btn">✅ Add Student</button>
                  <button type="button" className="jh-cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* Table Card */}
          <div className="jh-card">
            <div className="jh-search-wrap">
              <span className="jh-search-icon">🔍</span>
              <input
                className="jh-search"
                placeholder="Search by name, roll number or email..."
                value={search} onChange={e => setSearch(e.target.value)}
              />
            </div>

            {loading ? <div className="jh-spinner" /> : (
              <div className="jh-table-wrap">
                <table className="jh-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Roll No.</th>
                      <th>Student</th>
                      <th>Email</th>
                      <th>Semester</th>
                      <th>Batch</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s, i) => (
                      <tr key={s._id}>
                        <td style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>{i + 1}</td>
                        <td><span className="jh-roll-badge">{s.rollNumber}</span></td>
                        <td>
                          <div className="jh-name-cell">
                            <div className="jh-mini-avatar" style={{ background: avatarColors[i % avatarColors.length] }}>
                              {s.name[0].toUpperCase()}
                            </div>
                            <span style={{ fontWeight: 600, color: 'white' }}>{s.name}</span>
                          </div>
                        </td>
                        <td style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>{s.email}</td>
                        <td><span className="jh-sem-badge">Sem {s.semester}</span></td>
                        <td style={{ color: 'rgba(255,255,255,0.45)' }}>{s.batch}</td>
                        <td>
                          <button className="jh-del-btn" onClick={() => handleDelete(s._id, s.name)}>🗑 Delete</button>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr><td colSpan={7} className="jh-empty">No students found 🎓</td></tr>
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