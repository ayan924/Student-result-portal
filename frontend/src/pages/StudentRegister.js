import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentRegister } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function StudentRegister() {
  const [form, setForm] = useState({ rollNumber:'', name:'', email:'', password:'', semester:'', batch:'', phone:'' });
  const [loading, setLoading] = useState(false);
  const { loginStudent } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await studentRegister({ ...form, course:'BCA' });
      loginStudent(res.data.token, res.data.student);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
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
        @keyframes borderGlow { 0%,100%{box-shadow:0 0 15px rgba(212,175,55,0.2);}50%{box-shadow:0 0 30px rgba(212,175,55,0.4);} }
        @keyframes float { 0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);} }

        .jh-auth-page { min-height:100vh; background:#060d20; display:flex; align-items:center; justify-content:center; padding:24px 20px; font-family:'Outfit',sans-serif; position:relative; overflow:hidden; }
        .jh-bg-glow-1 { position:fixed; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle,rgba(26,86,219,0.15) 0%,transparent 70%); top:-150px; left:-150px; pointer-events:none; }
        .jh-bg-glow-2 { position:fixed; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle,rgba(108,71,255,0.12) 0%,transparent 70%); bottom:-100px; right:-100px; pointer-events:none; }

        .jh-auth-card { background:rgba(255,255,255,0.03); border:1px solid rgba(212,175,55,0.2); border-radius:20px; padding:36px 40px; width:100%; max-width:500px; backdrop-filter:blur(20px); animation:fadeInUp 0.7s ease-out, borderGlow 4s ease-in-out infinite; position:relative; z-index:1; }

        .jh-auth-logo { text-align:center; margin-bottom:28px; }
        .jh-logo-ring { width:72px; height:72px; border-radius:50%; border:2px solid rgba(212,175,55,0.4); display:flex; align-items:center; justify-content:center; margin:0 auto 14px; background:rgba(0,0,0,0.3); font-size:1.8rem; animation:float 3s ease-in-out infinite; }
        .jh-auth-univ { font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(212,175,55,0.8); font-weight:600; margin-bottom:6px; }
        .jh-auth-title { font-family:'Sora',sans-serif; font-size:1.5rem; font-weight:800; color:white; margin-bottom:4px; }
        .jh-auth-sub { font-size:0.83rem; color:rgba(255,255,255,0.4); }
        .jh-gold-divider { width:40px; height:2px; background:linear-gradient(90deg,transparent,#d4af37,transparent); margin:18px auto; border-radius:2px; }

        .jh-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .jh-full { grid-column:1/-1; }
        .jh-form-group { display:flex; flex-direction:column; gap:6px; }
        .jh-label { font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.08em; }
        .jh-input { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:11px 14px; color:white; font-size:0.9rem; font-family:'Outfit',sans-serif; transition:all 0.2s; outline:none; box-sizing:border-box; width:100%; }
        .jh-input:focus { border-color:rgba(26,86,219,0.6); background:rgba(26,86,219,0.08); box-shadow:0 0 0 3px rgba(26,86,219,0.15); }
        .jh-input::placeholder { color:rgba(255,255,255,0.2); }
        .jh-select { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:11px 14px; color:white; font-size:0.9rem; font-family:'Outfit',sans-serif; outline:none; cursor:pointer; width:100%; box-sizing:border-box; }
        .jh-select option { background:#0d1540; color:white; }

        .jh-submit-btn { width:100%; padding:13px; border-radius:10px; border:none; cursor:pointer; background:linear-gradient(135deg,#1a56db,#2563eb); color:white; font-size:0.95rem; font-weight:700; font-family:'Outfit',sans-serif; box-shadow:0 4px 20px rgba(26,86,219,0.4); transition:all 0.25s; display:flex; align-items:center; justify-content:center; gap:8px; margin-top:20px; }
        .jh-submit-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 28px rgba(26,86,219,0.55); }
        .jh-submit-btn:disabled { opacity:0.6; cursor:not-allowed; }
        .jh-spinner-sm { width:18px; height:18px; border-radius:50%; border:2px solid rgba(255,255,255,0.3); border-top-color:white; animation:spin 0.7s linear infinite; }

        .jh-links { margin-top:20px; text-align:center; }
        .jh-link-text { font-size:0.85rem; color:rgba(255,255,255,0.35); }
        .jh-link { color:#60a5fa; font-weight:600; text-decoration:none; transition:color 0.2s; }
        .jh-link:hover { color:#93c5fd; }
        .jh-quote { font-family:'Cormorant Garamond',serif; font-style:italic; font-size:0.82rem; color:rgba(212,175,55,0.45); text-align:center; margin-top:18px; line-height:1.6; }
      `}</style>

      <div className="jh-auth-page">
        <div className="jh-bg-glow-1" />
        <div className="jh-bg-glow-2" />

        <div className="jh-auth-card">
          <div className="jh-auth-logo">
            <div className="jh-logo-ring">📝</div>
            <div className="jh-auth-univ">Jamia Hamdard University</div>
            <div className="jh-auth-title">Create Account</div>
            <div className="jh-auth-sub">Register to access the student portal</div>
          </div>

          <div className="jh-gold-divider" />

          <form onSubmit={handleSubmit}>
            <div className="jh-form-grid">

              <div className="jh-form-group jh-full">
                <label className="jh-label">Full Name</label>
                <input className="jh-input" placeholder="Your full name"
                  value={form.name} onChange={e => setForm({ ...form, name:e.target.value })} required />
              </div>

              <div className="jh-form-group">
                <label className="jh-label">Roll Number</label>
                <input className="jh-input" placeholder="BCA2022001"
                  value={form.rollNumber} onChange={e => setForm({ ...form, rollNumber:e.target.value })} required />
              </div>

              <div className="jh-form-group">
                <label className="jh-label">Current Semester</label>
                <select className="jh-select" value={form.semester} onChange={e => setForm({ ...form, semester:e.target.value })} required>
                  <option value="">Select</option>
                  {[1,2,3,4,5,6].map(s => <option key={s} value={s}>Semester {s}</option>)}
                </select>
              </div>

              <div className="jh-form-group jh-full">
                <label className="jh-label">Email Address</label>
                <input className="jh-input" type="email" placeholder="your@email.com"
                  value={form.email} onChange={e => setForm({ ...form, email:e.target.value })} required />
              </div>

              <div className="jh-form-group">
                <label className="jh-label">Password</label>
                <input className="jh-input" type="password" placeholder="Min. 6 characters"
                  value={form.password} onChange={e => setForm({ ...form, password:e.target.value })} required />
              </div>

              <div className="jh-form-group">
                <label className="jh-label">Batch</label>
                <input className="jh-input" placeholder="2022-2025"
                  value={form.batch} onChange={e => setForm({ ...form, batch:e.target.value })} />
              </div>

              <div className="jh-form-group jh-full">
                <label className="jh-label">Phone Number</label>
                <input className="jh-input" type="tel" placeholder="Mobile number"
                  value={form.phone} onChange={e => setForm({ ...form, phone:e.target.value })} />
              </div>

            </div>

            <button type="submit" className="jh-submit-btn" disabled={loading}>
              {loading ? <><span className="jh-spinner-sm" /> Creating Account...</> : '✅ Create Account'}
            </button>
          </form>

          <div className="jh-links">
            <div className="jh-link-text">
              Already registered? <Link to="/login" className="jh-link">Login here</Link>
            </div>
          </div>

          <div className="jh-quote">"The journey of learning begins with a single step."</div>
        </div>
      </div>
    </>
  );
}