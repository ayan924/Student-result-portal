import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { adminLogin } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminLogin(form);
      loginAdmin(res.data.token, res.data.admin);
      toast.success('Admin logged in!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Sora:wght@700;800&family=Cormorant+Garamond:ital,wght@1,400&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);} }
        @keyframes spin { to{transform:rotate(360deg);} }
        @keyframes borderGlow { 0%,100%{box-shadow:0 0 15px rgba(212,175,55,0.2);}50%{box-shadow:0 0 30px rgba(212,175,55,0.5);} }
        @keyframes float { 0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);} }
        @keyframes scanline { 0%{top:-10%;}100%{top:110%;} }

        .jh-auth-page { min-height:100vh; background:#060d20; display:flex; align-items:center; justify-content:center; padding:20px; font-family:'Outfit',sans-serif; position:relative; overflow:hidden; }
        .jh-bg-glow-1 { position:fixed; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle,rgba(108,71,255,0.15) 0%,transparent 70%); top:-150px; right:-150px; pointer-events:none; }
        .jh-bg-glow-2 { position:fixed; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle,rgba(26,86,219,0.12) 0%,transparent 70%); bottom:-100px; left:-100px; pointer-events:none; }

        .jh-auth-card { background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.25); border-radius:20px; padding:40px; width:100%; max-width:420px; backdrop-filter:blur(20px); animation:fadeInUp 0.7s ease-out, borderGlow 4s ease-in-out infinite; position:relative; z-index:1; overflow:hidden; }

        /* Scanline effect */
        .jh-auth-card::before { content:''; position:absolute; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3),transparent); animation:scanline 4s linear infinite; pointer-events:none; z-index:0; }

        .jh-auth-logo { text-align:center; margin-bottom:32px; position:relative; z-index:1; }
        .jh-logo-ring { width:80px; height:80px; border-radius:50%; border:2px solid rgba(212,175,55,0.5); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; background:rgba(0,0,0,0.4); font-size:2rem; animation:float 3s ease-in-out infinite; }
        .jh-auth-univ { font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(212,175,55,0.8); font-weight:600; margin-bottom:6px; }
        .jh-auth-title { font-family:'Sora',sans-serif; font-size:1.6rem; font-weight:800; color:white; margin-bottom:6px; }
        .jh-auth-sub { font-size:0.82rem; color:rgba(229,62,62,0.7); font-weight:500; }
        .jh-restricted-badge { display:inline-flex; align-items:center; gap:6px; background:rgba(229,62,62,0.1); border:1px solid rgba(229,62,62,0.25); border-radius:20px; padding:4px 14px; font-size:0.7rem; color:rgba(229,62,62,0.8); font-weight:600; letter-spacing:0.08em; text-transform:uppercase; margin-top:8px; }

        .jh-gold-divider { width:40px; height:2px; background:linear-gradient(90deg,transparent,#d4af37,transparent); margin:20px auto; border-radius:2px; }

        .jh-form-group { margin-bottom:18px; position:relative; z-index:1; }
        .jh-label { display:block; font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px; }
        .jh-input { width:100%; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:12px 16px; color:white; font-size:0.92rem; font-family:'Outfit',sans-serif; transition:all 0.2s; outline:none; box-sizing:border-box; }
        .jh-input:focus { border-color:rgba(108,71,255,0.6); background:rgba(108,71,255,0.08); box-shadow:0 0 0 3px rgba(108,71,255,0.15); }
        .jh-input::placeholder { color:rgba(255,255,255,0.2); }

        .jh-submit-btn { width:100%; padding:13px; border-radius:10px; border:none; cursor:pointer; background:linear-gradient(135deg,#6c47ff,#1a56db); color:white; font-size:0.95rem; font-weight:700; font-family:'Outfit',sans-serif; box-shadow:0 4px 20px rgba(108,71,255,0.4); transition:all 0.25s; display:flex; align-items:center; justify-content:center; gap:8px; margin-top:24px; position:relative; z-index:1; }
        .jh-submit-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 28px rgba(108,71,255,0.55); }
        .jh-submit-btn:disabled { opacity:0.6; cursor:not-allowed; }
        .jh-spinner-sm { width:18px; height:18px; border-radius:50%; border:2px solid rgba(255,255,255,0.3); border-top-color:white; animation:spin 0.7s linear infinite; }

        .jh-links { margin-top:22px; text-align:center; position:relative; z-index:1; }
        .jh-link { color:rgba(255,255,255,0.35); font-size:0.82rem; text-decoration:none; transition:color 0.2s; }
        .jh-link:hover { color:rgba(255,255,255,0.6); }
        .jh-quote { font-family:'Cormorant Garamond',serif; font-style:italic; font-size:0.82rem; color:rgba(212,175,55,0.4); text-align:center; margin-top:20px; line-height:1.6; position:relative; z-index:1; }
      `}</style>

      <div className="jh-auth-page">
        <div className="jh-bg-glow-1" />
        <div className="jh-bg-glow-2" />

        <div className="jh-auth-card">
          <div className="jh-auth-logo">
            <div className="jh-logo-ring">🛡️</div>
            <div className="jh-auth-univ">Jamia Hamdard University</div>
            <div className="jh-auth-title">Admin Panel</div>
            <div className="jh-restricted-badge">🔴 Restricted Access</div>
          </div>

          <div className="jh-gold-divider" />

          <form onSubmit={handleSubmit}>
            <div className="jh-form-group">
              <label className="jh-label">Admin Email</label>
              <input className="jh-input" type="email" placeholder="admin@jamiahamdard.ac.in"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="jh-form-group">
              <label className="jh-label">Password</label>
              <input className="jh-input" type="password" placeholder="Admin password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>

            <button type="submit" className="jh-submit-btn" disabled={loading}>
              {loading ? <><span className="jh-spinner-sm" /> Authenticating...</> : '🔒 Admin Login'}
            </button>
          </form>

          <div className="jh-links">
            <Link to="/login" className="jh-link">← Back to Student Login</Link>
          </div>

          <div className="jh-quote">"With great power comes great responsibility."</div>
        </div>
      </div>
    </>
  );
}