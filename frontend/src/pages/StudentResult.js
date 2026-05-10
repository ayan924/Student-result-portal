import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import toast from 'react-hot-toast';
import { getResultBySemester } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function StudentResult() {
  const { semester } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const printRef = useRef();

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await getResultBySemester(semester);
        setResult(res.data.result);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Result not found');
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [semester]);

  const handlePrint = useReactToPrint({ content: () => printRef.current, documentTitle: `Result_Sem${semester}` });

  const gradeColor = (grade) => {
    if (!grade) return 'rgba(255,255,255,0.4)';
    if (grade === 'O') return '#34d399';
    if (grade === 'A+') return '#34d399';
    if (grade === 'A') return '#60a5fa';
    if (grade === 'B+') return '#818cf8';
    if (grade === 'B') return '#a78bfa';
    if (grade === 'C') return '#fbbf24';
    return '#f87171';
  };

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'#060d20', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:40, height:40, borderRadius:'50%', border:'3px solid rgba(255,255,255,0.1)', borderTopColor:'#1a56db', animation:'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }

        .jh-layout { display:flex; min-height:100vh; background:#060d20; font-family:'Outfit',sans-serif; }

        /* Sidebar */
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
        .jh-user-roll { font-size:0.65rem; color:rgba(212,175,55,0.7); }
        .jh-logout-btn { background:none; border:none; color:rgba(255,255,255,0.3); cursor:pointer; font-size:1rem; padding:4px; transition:color 0.2s; margin-left:auto; }
        .jh-logout-btn:hover { color:#e53e3e; }

        /* Main */
        .jh-main { flex:1; overflow-y:auto; padding:28px 32px; }
        .jh-page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:28px; animation:fadeInUp 0.5s ease-out; }
        .jh-page-title { font-family:'Sora',sans-serif; font-size:1.7rem; font-weight:800; color:white; margin-bottom:4px; }
        .jh-page-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }
        .jh-gold-line { width:48px; height:2px; margin-top:10px; background:linear-gradient(90deg,#d4af37,transparent); border-radius:2px; }
        .jh-header-btns { display:flex; gap:12px; }
        .jh-print-btn { padding:10px 20px; border-radius:8px; border:none; cursor:pointer; background:linear-gradient(135deg,#1a56db,#2563eb); color:white; font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif; box-shadow:0 4px 14px rgba(26,86,219,0.35); transition:all 0.2s; }
        .jh-print-btn:hover { transform:translateY(-2px); }
        .jh-back-btn { padding:10px 20px; border-radius:8px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); color:rgba(255,255,255,0.7); font-size:0.88rem; font-weight:600; font-family:'Outfit',sans-serif; text-decoration:none; transition:all 0.2s; }
        .jh-back-btn:hover { background:rgba(255,255,255,0.12); color:white; }

        /* Result Hero */
        .jh-result-hero { background:linear-gradient(135deg,#0a0f2c,#0d1b4b,#1a1464); border:1px solid rgba(212,175,55,0.2); border-radius:16px; padding:28px 32px; margin-bottom:20px; animation:fadeInUp 0.5s ease-out 0.1s both; position:relative; overflow:hidden; }
        .jh-result-hero::before { content:''; position:absolute; top:-60px; right:-60px; width:200px; height:200px; border-radius:50%; background:radial-gradient(circle,rgba(108,71,255,0.2),transparent); pointer-events:none; }
        .jh-result-hero-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px; margin-bottom:24px; }
        .jh-result-badge { font-size:0.68rem; letter-spacing:0.15em; text-transform:uppercase; color:rgba(212,175,55,0.8); font-weight:600; margin-bottom:8px; }
        .jh-result-name { font-family:'Sora',sans-serif; font-size:1.8rem; font-weight:800; color:white; margin-bottom:8px; }
        .jh-result-meta { font-size:0.88rem; color:rgba(255,255,255,0.5); }
        .jh-result-meta strong { color:rgba(255,255,255,0.8); }
        .jh-sgpa-circle { width:90px; height:90px; border-radius:50%; border:2px solid rgba(212,175,55,0.4); background:rgba(0,0,0,0.3); display:flex; flex-direction:column; align-items:center; justify-content:center; flex-shrink:0; }
        .jh-sgpa-val { font-family:'Sora',sans-serif; font-size:1.8rem; font-weight:800; color:#d4af37; line-height:1; }
        .jh-sgpa-label { font-size:0.6rem; color:rgba(212,175,55,0.6); text-transform:uppercase; letter-spacing:0.1em; margin-top:2px; }

        .jh-result-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
        .jh-result-stat { background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:14px 16px; }
        .jh-result-stat-label { font-size:0.7rem; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px; }
        .jh-result-stat-val { font-size:1.1rem; font-weight:700; color:white; font-family:'Sora',sans-serif; }

        /* Card */
        .jh-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:24px; backdrop-filter:blur(10px); margin-bottom:16px; animation:fadeInUp 0.5s ease-out 0.2s both; }
        .jh-card-title { font-size:0.95rem; font-weight:700; color:white; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
        .jh-card-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.07); }

        /* Table */
        .jh-table-wrap { overflow-x:auto; }
        .jh-table { width:100%; border-collapse:collapse; font-size:0.86rem; }
        .jh-table thead { background:transparent !important; }
        .jh-table thead tr { border-bottom:1px solid rgba(255,255,255,0.08); }
        .jh-table th { padding:10px 12px; text-align:left; font-size:0.7rem; font-weight:600; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:0.07em; background:transparent !important; white-space:nowrap; }
        .jh-table td { padding:13px 12px; border-bottom:1px solid rgba(255,255,255,0.04); color:rgba(255,255,255,0.75); vertical-align:middle; }
        .jh-table tbody tr:hover { background:rgba(255,255,255,0.03); }
        .jh-table tbody tr:last-child td { border-bottom:none; }

        .jh-code-badge { background:rgba(26,86,219,0.2); color:#60a5fa; padding:2px 8px; border-radius:4px; font-size:0.75rem; font-weight:700; font-family:monospace; border:1px solid rgba(26,86,219,0.3); }
        .jh-sub-name { font-weight:600; color:white; }
        .jh-total-marks { font-weight:700; color:white; }
        .jh-pass-badge { background:rgba(14,163,113,0.2); color:#34d399; padding:2px 10px; border-radius:20px; font-size:0.72rem; font-weight:700; border:1px solid rgba(14,163,113,0.3); }
        .jh-fail-badge { background:rgba(229,62,62,0.2); color:#f87171; padding:2px 10px; border-radius:20px; font-size:0.72rem; font-weight:700; border:1px solid rgba(229,62,62,0.3); }

        /* Grade Scale */
        .jh-grade-scale { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px; }
        .jh-grade-item { border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:8px 14px; text-align:center; min-width:70px; background:rgba(255,255,255,0.03); }
        .jh-grade-letter { font-weight:800; font-size:1.1rem; font-family:'Sora',sans-serif; }
        .jh-grade-range { font-size:0.68rem; color:rgba(255,255,255,0.35); margin-top:2px; }
        .jh-grade-pts { font-size:0.68rem; color:rgba(255,255,255,0.25); }
        .jh-note { font-size:0.78rem; color:rgba(255,255,255,0.3); border-top:1px solid rgba(255,255,255,0.06); padding-top:12px; line-height:1.7; }

        /* Empty */
        .jh-empty { text-align:center; padding:60px 20px; }
        .jh-empty-icon { font-size:3rem; margin-bottom:14px; opacity:0.4; }
        .jh-empty-title { font-size:1.1rem; font-weight:700; color:rgba(255,255,255,0.5); margin-bottom:8px; }
        .jh-empty-text { font-size:0.88rem; color:rgba(255,255,255,0.25); }

        @media print {
          .jh-sidebar, .jh-page-header { display:none !important; }
          .jh-main { padding:0; }
          .jh-result-hero, .jh-card { border:1px solid #ddd !important; background:white !important; color:black !important; }
        }
      `}</style>

      <div className="jh-layout">
        {/* Sidebar */}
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
            <Link className="jh-nav-item" to="/dashboard"><span>📊</span> Dashboard</Link>
            <div className="jh-nav-label" style={{ marginTop:12 }}>Semesters</div>
            {[1,2,3,4,5,6].map(s => (
              <Link key={s} className={`jh-nav-item ${parseInt(semester) === s ? 'active' : ''}`} to={`/result/${s}`}>
                <span>📄</span> Semester {s}
              </Link>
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

        <main className="jh-main">
          {/* Header */}
          <div className="jh-page-header no-print">
            <div>
              <div className="jh-page-title">📄 Semester {semester} Result</div>
              <div className="jh-page-sub">Subject-wise marks and detailed breakdown</div>
              <div className="jh-gold-line" />
            </div>
            <div className="jh-header-btns">
              {result && <button className="jh-print-btn" onClick={handlePrint}>🖨️ Print / Download</button>}
              <Link to="/dashboard" className="jh-back-btn">← Back</Link>
            </div>
          </div>

          {!result ? (
            <div className="jh-card">
              <div className="jh-empty">
                <div className="jh-empty-icon">📭</div>
                <div className="jh-empty-title">Result Not Available</div>
                <div className="jh-empty-text">Result for Semester {semester} has not been published yet.</div>
              </div>
            </div>
          ) : (
            <div ref={printRef}>
              {/* Result Hero */}
              <div className="jh-result-hero">
                <div className="jh-result-hero-top">
                  <div>
                    <div className="jh-result-badge">Jamia Hamdard University · BCA Programme · Semester {result.semester}</div>
                    <div className="jh-result-name">{user?.name}</div>
                    <div className="jh-result-meta">
                      Roll: <strong>{result.rollNumber}</strong> &nbsp;·&nbsp; {result.examMonth} {result.examYear}
                    </div>
                  </div>
                  <div className="jh-sgpa-circle">
                    <div className="jh-sgpa-val">{result.sgpa}</div>
                    <div className="jh-sgpa-label">SGPA</div>
                  </div>
                </div>

                <div className="jh-result-stats">
                  {[
                    { label:'Total Marks', value:`${result.obtainedMarks}/${result.totalMarks}` },
                    { label:'Percentage', value:`${result.percentage}%` },
                    { label:'Result', value:result.result },
                    { label:'Division', value:result.division },
                  ].map(item => (
                    <div key={item.label} className="jh-result-stat">
                      <div className="jh-result-stat-label">{item.label}</div>
                      <div className="jh-result-stat-val" style={{
                        color: item.label === 'Result' ? (result.result === 'Pass' ? '#34d399' : '#f87171') : 'white'
                      }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject Table */}
              <div className="jh-card">
                <div className="jh-card-title">📚 Subject-wise Marks</div>
                <div className="jh-table-wrap">
                  <table className="jh-table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Subject</th>
                        <th>Max</th>
                        <th>Theory</th>
                        <th>Practical</th>
                        <th>Internal</th>
                        <th>Total</th>
                        <th>Grade</th>
                        <th>Points</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.subjects.map((sub, i) => {
                        const total = sub.marksObtained + (sub.practicalMarks || 0) + (sub.internalMarks || 0);
                        return (
                          <tr key={i}>
                            <td><span className="jh-code-badge">{sub.subjectCode}</span></td>
                            <td><span className="jh-sub-name">{sub.subjectName}</span></td>
                            <td style={{ color:'rgba(255,255,255,0.45)' }}>{sub.maxMarks}</td>
                            <td>{sub.marksObtained}</td>
                            <td>{sub.practicalMarks || 0}</td>
                            <td>{sub.internalMarks || 0}</td>
                            <td><span className="jh-total-marks">{total}</span></td>
                            <td><span style={{ fontWeight:800, color:gradeColor(sub.grade), fontSize:'1rem' }}>{sub.grade}</span></td>
                            <td style={{ color:'rgba(255,255,255,0.6)' }}>{sub.gradePoints}</td>
                            <td>
                              <span className={sub.status === 'Pass' ? 'jh-pass-badge' : 'jh-fail-badge'}>
                                {sub.status === 'Pass' ? '✅ Pass' : '❌ Fail'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Grade Scale */}
              <div className="jh-card">
                <div className="jh-card-title">📊 Grading Scale</div>
                <div className="jh-grade-scale">
                  {[
                    { g:'O', r:'≥90%', p:10 }, { g:'A+', r:'80-89%', p:9 },
                    { g:'A', r:'70-79%', p:8 }, { g:'B+', r:'60-69%', p:7 },
                    { g:'B', r:'50-59%', p:6 }, { g:'C', r:'40-49%', p:5 },
                    { g:'F', r:'<40%', p:0 },
                  ].map(item => (
                    <div key={item.g} className="jh-grade-item">
                      <div className="jh-grade-letter" style={{ color:gradeColor(item.g) }}>{item.g}</div>
                      <div className="jh-grade-range">{item.r}</div>
                      <div className="jh-grade-pts">{item.p} pts</div>
                    </div>
                  ))}
                </div>
                <div className="jh-note">
                  <strong style={{ color:'rgba(255,255,255,0.5)' }}>Note:</strong> This is a computer-generated result.
                  For any discrepancy, contact the examination department. &nbsp;|&nbsp;
                  Generated on {new Date().toLocaleDateString('en-IN')}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}