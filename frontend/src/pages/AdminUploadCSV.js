import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { uploadCSV } from '../utils/api';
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
          <Link className="jh-nav-item" to="/admin/results"><span>📄</span> Results</Link>
          <Link className="jh-nav-item active" to="/admin/upload-csv"><span>📤</span> Upload CSV</Link>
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

export default function AdminUploadCSV() {
  const { user, logout } = useAuth();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Please select a CSV file');
    const formData = new FormData();
    formData.append('file', file);
    setLoading(true);
    try {
      const res = await uploadCSV(formData);
      setUploadResult(res.data);
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.name.endsWith('.csv')) {
      setFile(dropped);
      setUploadResult(null);
    } else {
      toast.error('Please drop a valid CSV file');
    }
  };

  const csvSample = `rollNumber,semester,examYear,examMonth,subjectCode,subjectName,maxMarks,marksObtained,practicalMarks,internalMarks,credits
BCA2022001,1,2023,May/June,CS101,Programming in C,100,72,18,12,4
BCA2022002,1,2023,May/June,CS101,Programming in C,100,85,22,14,4`;

  const downloadSample = () => {
    const blob = new Blob([csvSample], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'sample_results.csv'; a.click();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }
        @keyframes pulse { 0%,100%{opacity:0.6;}50%{opacity:1;} }

        .jh-layout { display:flex; min-height:100vh; background:#060d20; font-family:'Outfit',sans-serif; }
        .jh-main { flex:1; overflow-y:auto; padding:28px 32px; }

        .jh-page-header { margin-bottom:28px; animation:fadeInUp 0.5s ease-out; }
        .jh-page-title { font-family:'Sora',sans-serif; font-size:1.7rem; font-weight:800; color:white; margin-bottom:4px; }
        .jh-page-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }
        .jh-gold-line { width:48px; height:2px; margin-top:10px; background:linear-gradient(90deg,#d4af37,transparent); border-radius:2px; }

        .jh-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; }

        .jh-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:24px; backdrop-filter:blur(10px); animation:fadeInUp 0.5s ease-out 0.1s both; }
        .jh-card-title { font-size:0.95rem; font-weight:700; color:white; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
        .jh-card-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.07); }

        /* Drop Zone */
        .jh-dropzone {
          border:2px dashed rgba(255,255,255,0.15); border-radius:12px; padding:36px 20px;
          text-align:center; margin-bottom:20px; transition:all 0.25s; cursor:pointer;
          background:rgba(255,255,255,0.02);
        }
        .jh-dropzone.drag-over { border-color:rgba(26,86,219,0.6); background:rgba(26,86,219,0.08); }
        .jh-dropzone.has-file { border-color:rgba(14,163,113,0.5); background:rgba(14,163,113,0.06); }
        .jh-dropzone:hover { border-color:rgba(255,255,255,0.3); background:rgba(255,255,255,0.04); }
        .jh-drop-icon { font-size:2.8rem; margin-bottom:12px; display:block; animation:pulse 2s infinite; }
        .jh-drop-text { font-size:0.9rem; color:rgba(255,255,255,0.5); margin-bottom:14px; }
        .jh-drop-label {
          display:inline-block; padding:9px 20px; border-radius:8px; cursor:pointer;
          background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.2);
          color:rgba(255,255,255,0.8); font-size:0.85rem; font-weight:600;
          transition:all 0.2s; font-family:'Outfit',sans-serif;
        }
        .jh-drop-label:hover { background:rgba(255,255,255,0.15); border-color:rgba(255,255,255,0.4); }
        .jh-file-name { margin-top:12px; color:#34d399; font-weight:600; font-size:0.88rem; }

        /* Buttons */
        .jh-upload-btn {
          padding:11px 24px; border-radius:8px; border:none; cursor:pointer;
          background:linear-gradient(135deg,#1a56db,#2563eb); color:white;
          font-size:0.9rem; font-weight:600; font-family:'Outfit',sans-serif;
          box-shadow:0 4px 14px rgba(26,86,219,0.35); transition:all 0.2s;
          display:inline-flex; align-items:center; gap:8px;
        }
        .jh-upload-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 6px 20px rgba(26,86,219,0.5); }
        .jh-upload-btn:disabled { opacity:0.5; cursor:not-allowed; }
        .jh-sample-btn {
          padding:11px 24px; border-radius:8px; cursor:pointer;
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15);
          color:rgba(255,255,255,0.7); font-size:0.9rem; font-weight:600;
          font-family:'Outfit',sans-serif; transition:all 0.2s; display:inline-flex; align-items:center; gap:8px;
        }
        .jh-sample-btn:hover { background:rgba(255,255,255,0.12); color:white; }
        .jh-btn-row { display:flex; gap:12px; flex-wrap:wrap; }

        /* Upload Result */
        .jh-result-success { margin-top:20px; padding:16px; background:rgba(14,163,113,0.1); border:1px solid rgba(14,163,113,0.25); border-radius:10px; }
        .jh-result-title { color:#34d399; font-weight:700; font-size:0.9rem; margin-bottom:8px; }
        .jh-error-title { color:#f87171; font-weight:700; font-size:0.85rem; margin-bottom:6px; margin-top:12px; }
        .jh-error-list { font-size:0.8rem; color:rgba(248,113,113,0.8); padding-left:18px; line-height:1.9; }

        /* Format Guide */
        .jh-code-block {
          background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.08);
          border-radius:10px; padding:18px; margin-bottom:16px; overflow-x:auto;
        }
        .jh-code-block pre { color:#94a3b8; font-size:0.75rem; line-height:1.8; margin:0; font-family:'Courier New',monospace; }
        .jh-code-key { color:#60a5fa; }
        .jh-code-val { color:#34d399; }

        .jh-warning-box {
          background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.2);
          border-radius:10px; padding:16px; font-size:0.83rem;
        }
        .jh-warning-title { color:#fbbf24; font-weight:700; margin-bottom:10px; }
        .jh-warning-list { padding-left:18px; line-height:2.1; color:rgba(251,191,36,0.75); }

        .jh-spinner { width:36px; height:36px; border-radius:50%; border:3px solid rgba(255,255,255,0.1); border-top-color:#1a56db; animation:spin 0.8s linear infinite; display:inline-block; }
      `}</style>

      <div className="jh-layout">
        <AdminSidebar user={user} logout={logout} />

        <main className="jh-main">
          {/* Header */}
          <div className="jh-page-header">
            <div className="jh-page-title">📤 Bulk Upload Results</div>
            <div className="jh-page-sub">Jamia Hamdard University · Upload multiple results via CSV</div>
            <div className="jh-gold-line" />
          </div>

          <div className="jh-grid">
            {/* Upload Card */}
            <div className="jh-card">
              <div className="jh-card-title">📁 Upload CSV File</div>
              <form onSubmit={handleUpload}>
                <div
                  className={`jh-dropzone ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <span className="jh-drop-icon">{file ? '✅' : '📂'}</span>
                  <div className="jh-drop-text">
                    {file ? 'File selected!' : 'Drag & drop your CSV here, or'}
                  </div>
                  <input type="file" accept=".csv" id="csvFile" style={{ display:'none' }}
                    onChange={e => { setFile(e.target.files[0]); setUploadResult(null); }} />
                  {!file && (
                    <label htmlFor="csvFile" className="jh-drop-label">Browse File</label>
                  )}
                  {file && (
                    <>
                      <div className="jh-file-name">📄 {file.name}</div>
                      <label htmlFor="csvFile" className="jh-drop-label" style={{ marginTop:10, display:'inline-block' }}>Change File</label>
                    </>
                  )}
                </div>

                <div className="jh-btn-row">
                  <button type="submit" className="jh-upload-btn" disabled={loading || !file}>
                    {loading ? <><span className="jh-spinner" style={{ width:18, height:18, borderWidth:2 }} /> Uploading...</> : '📤 Upload Results'}
                  </button>
                  <button type="button" className="jh-sample-btn" onClick={downloadSample}>
                    📥 Sample CSV
                  </button>
                </div>
              </form>

              {uploadResult && (
                <div className="jh-result-success">
                  <div className="jh-result-title">✅ {uploadResult.message}</div>
                  {uploadResult.errors && uploadResult.errors.length > 0 && (
                    <>
                      <div className="jh-error-title">⚠️ Errors ({uploadResult.errors.length})</div>
                      <ul className="jh-error-list">
                        {uploadResult.errors.map((e, i) => <li key={i}>{e}</li>)}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Guide Card */}
            <div className="jh-card" style={{ animationDelay:'0.15s' }}>
              <div className="jh-card-title">📋 CSV Format Guide</div>
              <p style={{ fontSize:'0.85rem', color:'rgba(255,255,255,0.45)', marginBottom:16, lineHeight:1.7 }}>
                Each row = one subject for one student. Students must already be registered in the system.
              </p>

              <div className="jh-code-block">
                <pre>{[
                  ['rollNumber    ', 'BCA2022001'],
                  ['semester      ', '1 to 6'],
                  ['examYear      ', '2023'],
                  ['examMonth     ', 'May/June or Nov/Dec'],
                  ['subjectCode   ', 'CS101'],
                  ['subjectName   ', 'Programming in C'],
                  ['maxMarks      ', '100'],
                  ['marksObtained ', 'Theory marks'],
                  ['practicalMarks', 'Practical marks'],
                  ['internalMarks ', 'Internal/sessional'],
                  ['credits       ', 'Credit points'],
                ].map(([k,v]) => `${k}→ ${v}`).join('\n')}</pre>
              </div>

              <div className="jh-warning-box">
                <div className="jh-warning-title">⚠️ Important Notes</div>
                <ul className="jh-warning-list">
                  <li>Students must be registered first</li>
                  <li>Roll numbers are case-insensitive</li>
                  <li>GPA and grades are auto-calculated</li>
                  <li>Results are auto-published on upload</li>
                  <li>Duplicate semester results are skipped</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}