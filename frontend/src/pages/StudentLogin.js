import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentLogin } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function StudentLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { loginStudent } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await studentLogin(form);
      loginStudent(res.data.token, res.data.student);
      toast.success('Welcome ' + res.data.student.name + '!');
      navigate('/dashboard');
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

        .jh-auth-page {
          min-height:100vh;
          background: #060d20;
          display:flex; align-items:center; justify-content:center;
          padding:20px; font-family:'Outfit',sans-serif;
          position:relative; overflow:hidden;
        }
        .jh-bg-glow-1 { position:fixed; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle,rgba(26,86,219,0.15) 0%,transparent 70%); top:-150px; left:-150px; pointer-events:none; }
        .jh-bg-glow-2 { position:fixed; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle,rgba(108,71,255,0.12) 0%,transparent 70%); bottom:-100px; right:-100px; pointer-events:none; }

        .jh-auth-card {
          background:rgba(255,255,255,0.03);
          border:1px solid rgba(212,175,55,0.2);
          border-radius:20px; padding:40px;
          width:100%; max-width:420px;
          backdrop-filter:blur(20px);
          animation:fadeInUp 0.7s ease-out, borderGlow 4s ease-in-out infinite;
          position:relative; z-index:1;
        }

        /* Logo */
        .jh-auth-logo { text-align:center; margin-bottom:32px; }
        .jh-logo-ring {
          width:80px; height:80px; border-radius:50%;
          border:2px solid rgba(212,175,55,0.4);
          display:flex; align-items:center; justify-content:center;
          margin:0 auto 16px; background:rgba(0,0,0,0.3);
          font-size:2rem; animation:float 3s ease-in-out infinite;
        }
        .jh-auth-univ { font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(212,175,55,0.8); font-weight:600; margin-bottom:6px; }
        .jh-auth-title { font-family:'Sora',sans-serif; font-size:1.6rem; font-weight:800; color:white; margin-bottom:6px; }
        .jh-auth-sub { font-size:0.85rem; color:rgba(255,255,255,0.4); }

        .jh-gold-divider { width:40px; height:2px; background:linear-gradient(90deg,transparent,#d4af37,transparent); margin:20px auto; border-radius:2px; }

        /* Form */
        .jh-form-group { margin-bottom:18px; }
        .jh-label { display:block; font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px; }
        .jh-input {
          width:100%; background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.12);
          border-radius:10px; padding:12px 16px;
          color:white; font-size:0.92rem; font-family:'Outfit',sans-serif;
          transition:all 0.2s; outline:none; box-sizing:border-box;
        }
        .jh-input:focus { border-color:rgba(26,86,219,0.6); background:rgba(26,86,219,0.08); box-shadow:0 0 0 3px rgba(26,86,219,0.15); }
        .jh-input::placeholder { color:rgba(255,255,255,0.2); }

        .jh-submit-btn {
          width:100%; padding:13px; border-radius:10px; border:none; cursor:pointer;
          background:linear-gradient(135deg,#1a56db,#2563eb); color:white;
          font-size:0.95rem; font-weight:700; font-family:'Outfit',sans-serif;
          box-shadow:0 4px 20px rgba(26,86,219,0.4); transition:all 0.25s;
          display:flex; align-items:center; justify-content:center; gap:8px;
          margin-top:24px;
        }
        .jh-submit-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 28px rgba(26,86,219,0.55); }
        .jh-submit-btn:disabled { opacity:0.6; cursor:not-allowed; }

        .jh-spinner-sm { width:18px; height:18px; border-radius:50%; border:2px solid rgba(255,255,255,0.3); border-top-color:white; animation:spin 0.7s linear infinite; }

        .jh-links { margin-top:24px; text-align:center; }
        .jh-link-text { font-size:0.85rem; color:rgba(255,255,255,0.35); margin-bottom:8px; }
        .jh-link { color:#60a5fa; font-weight:600; text-decoration:none; transition:color 0.2s; }
        .jh-link:hover { color:#93c5fd; }
        .jh-link-admin { color:rgba(255,255,255,0.25); font-size:0.8rem; text-decoration:none; transition:color 0.2s; }
        .jh-link-admin:hover { color:rgba(255,255,255,0.5); }

        .jh-quote { font-family:'Cormorant Garamond',serif; font-style:italic; font-size:0.82rem; color:rgba(212,175,55,0.5); text-align:center; margin-top:20px; line-height:1.6; }
      `}</style>

      <div className="jh-auth-page">
        <div className="jh-bg-glow-1" />
        <div className="jh-bg-glow-2" />

        <div className="jh-auth-card">
          {/* Logo */}
          <div className="jh-auth-logo">
            <div className="jh-logo-ring">🎓</div>
            <div className="jh-auth-univ">Jamia Hamdard University</div>
            <div className="jh-auth-title">Student Portal</div>
            <div className="jh-auth-sub">Sign in to view your results</div>
          </div>

          <div className="jh-gold-divider" />

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="jh-form-group">
              <label className="jh-label">Email Address</label>
              <input className="jh-input" type="email" placeholder="student@jamiahamdard.ac.in"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="jh-form-group">
              <label className="jh-label">Password</label>
              <input className="jh-input" type="password" placeholder="Enter your password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>

            <button type="submit" className="jh-submit-btn" disabled={loading}>
              {loading ? <><span className="jh-spinner-sm" /> Signing in...</> : '🎓 Sign In'}
            </button>
          </form>

          {/* Links */}
          <div className="jh-links">
            <div className="jh-link-text">
              Don't have an account?{' '}
              <Link to="/register" className="jh-link">Register here</Link>
            </div>
            <Link to="/admin/login" className="jh-link-admin">Admin Login →</Link>
          </div>

          <div className="jh-quote">"Knowledge is the path to excellence."</div>
        </div>
      </div>
    </>
  );
}