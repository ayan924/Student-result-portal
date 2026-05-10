import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.6,
        dy: (Math.random() - 0.5) * 0.6,
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(draw);
    }
    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Playfair Display', 'Georgia', serif",
      color: 'white',
    }}>

      {/* ── BACKGROUND CAMPUS IMAGE ── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `url('https://www.jamiahamdard.ac.in/images/campus1.jpg'), url('https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'brightness(0.35)',
      }} />

      {/* ── GRADIENT OVERLAY ── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        background: 'linear-gradient(180deg, rgba(5,20,50,0.6) 0%, rgba(10,15,40,0.75) 50%, rgba(5,10,30,0.9) 100%)',
      }} />

      {/* ── PARTICLE CANVAS ── */}
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 1, opacity: 0.5 }} />

      {/* ── DECORATIVE GLOWS ── */}
      <div style={{
        position: 'fixed', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(20,90,180,0.25) 0%, transparent 70%)',
        top: '-150px', left: '-150px', zIndex: 1,
        animation: 'pulse 5s ease-in-out infinite',
      }} />
      <div style={{
        position: 'fixed', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(180,140,20,0.2) 0%, transparent 70%)',
        bottom: '-100px', right: '-100px', zIndex: 1,
        animation: 'pulse 6s ease-in-out infinite reverse',
      }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&family=Cormorant+Garamond:wght@300;400;600&family=Outfit:wght@300;400;600;700&display=swap');

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes borderGlow {
          0%, 100% { box-shadow: 0 0 15px rgba(212,175,55,0.3); }
          50% { box-shadow: 0 0 30px rgba(212,175,55,0.6); }
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #1a56db, #2563eb);
          color: white; border: none; padding: 14px 32px;
          border-radius: 6px; font-size: 0.95rem; font-weight: 600;
          cursor: pointer; text-decoration: none; display: inline-flex;
          align-items: center; gap: 8px; transition: all 0.3s;
          box-shadow: 0 4px 20px rgba(26,86,219,0.4);
          font-family: 'Outfit', sans-serif; letter-spacing: 0.03em;
        }
        .hero-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(26,86,219,0.6);
          background: linear-gradient(135deg, #1e63f0, #3b7ef8);
        }
        .hero-btn-outline {
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.9);
          border: 1.5px solid rgba(255,255,255,0.25);
          padding: 14px 32px; border-radius: 6px; font-size: 0.95rem;
          font-weight: 600; cursor: pointer; text-decoration: none;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.3s; backdrop-filter: blur(10px);
          font-family: 'Outfit', sans-serif; letter-spacing: 0.03em;
        }
        .hero-btn-outline:hover {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.5);
          transform: translateY(-3px);
        }
        .hero-btn-admin {
          background: rgba(212,175,55,0.1);
          color: rgba(212,175,55,0.9);
          border: 1.5px solid rgba(212,175,55,0.35);
          padding: 14px 32px; border-radius: 6px; font-size: 0.95rem;
          font-weight: 600; cursor: pointer; text-decoration: none;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.3s; backdrop-filter: blur(10px);
          font-family: 'Outfit', sans-serif; letter-spacing: 0.03em;
        }
        .hero-btn-admin:hover {
          background: rgba(212,175,55,0.2);
          border-color: rgba(212,175,55,0.7);
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(212,175,55,0.25);
        }
        .feature-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; padding: 22px 20px;
          text-align: center; transition: all 0.35s;
          font-family: 'Outfit', sans-serif;
        }
        .feature-card:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(212,175,55,0.4);
          transform: translateY(-6px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .gold-divider {
          width: 60px; height: 2px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          margin: 0 auto;
        }
        .logo-ring {
          animation: borderGlow 3s ease-in-out infinite;
        }
      `}</style>

      {/* ══════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════ */}
      <div style={{
        position: 'relative', zIndex: 2,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center',
      }}>

        {/* ── LOGO + UNIVERSITY NAME ── */}
        <div style={{ animation: 'fadeInDown 0.9s ease-out', marginBottom: 28 }}>

          {/* Logo Circle */}
          <div className="logo-ring" style={{
            width: 90, height: 90, borderRadius: '50%',
            border: '2px solid rgba(212,175,55,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(10px)',
            overflow: 'hidden',
          }}>
            <img
              src="https://www.jamiahamdard.ac.in/images/logo.png"
              alt="Jamia Hamdard"
              style={{ width: 70, height: 70, objectFit: 'contain' }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<span style="font-size:2.5rem">🎓</span>';
              }}
            />
          </div>

          {/* University Name */}
          <div style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '0.7rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'rgba(212,175,55,0.9)',
            fontWeight: 600, marginBottom: 4,
          }}>
            Jamia Hamdard University, New Delhi
          </div>
          <div style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '0.65rem', letterSpacing: '0.15em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
          }}>
            NAAC A+ Accredited · Institute of Eminence · Est. 1989
          </div>
        </div>

        {/* ── GOLD DIVIDER ── */}
        <div className="gold-divider" style={{ marginBottom: 28 }} />

        {/* ── MAIN HEADING ── */}
        <div style={{ animation: 'fadeInUp 0.9s ease-out 0.1s both' }}>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(26,86,219,0.3), rgba(108,71,255,0.3))',
            border: '1px solid rgba(255,255,255,0.15)',
            padding: '6px 20px', borderRadius: 100,
            fontSize: '0.72rem', letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(10px)', marginBottom: 18,
            fontFamily: "'Outfit', sans-serif",
          }}>
            BCA Major Project — 2024-25
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
            fontWeight: 800, lineHeight: 1.1, marginBottom: 0,
            fontFamily: "'Playfair Display', serif",
            background: 'linear-gradient(135deg, #ffffff 0%, #e2e8ff 40%, #a5b4fc 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Student Result Portal
          </h1>
        </div>

        {/* ── QUOTE ── */}
        <div style={{
          animation: 'fadeInUp 0.9s ease-out 0.2s both',
          margin: '24px auto 0', maxWidth: 520,
          padding: '16px 24px',
          background: 'rgba(212,175,55,0.06)',
          border: '1px solid rgba(212,175,55,0.2)',
          borderRadius: 10, backdropFilter: 'blur(10px)',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.05rem', fontStyle: 'italic',
            color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, margin: 0,
          }}>
            "Education is the most powerful weapon which you can use to change the world."
          </p>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '0.72rem', color: 'rgba(212,175,55,0.7)',
            marginTop: 8, letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            — Nelson Mandela
          </p>
        </div>

        {/* ── DESCRIPTION ── */}
        <p style={{
          animation: 'fadeInUp 0.9s ease-out 0.3s both',
          fontSize: '0.95rem', color: 'rgba(255,255,255,0.55)',
          maxWidth: 500, margin: '20px auto 32px', lineHeight: 1.8,
          fontFamily: "'Outfit', sans-serif",
        }}>
          Check semester results, view subject-wise marks, calculate SGPA/CGPA,
          and download your marksheet — all in one secure place.
        </p>

        {/* ── BUTTONS ── */}
        <div style={{
          animation: 'fadeInUp 0.9s ease-out 0.4s both',
          display: 'flex', gap: 14, justifyContent: 'center',
          flexWrap: 'wrap', marginBottom: 52,
        }}>
          <Link to="/login" className="hero-btn-primary">🎓 Student Login</Link>
          <Link to="/register" className="hero-btn-outline">📝 Register</Link>
          <Link to="/admin/login" className="hero-btn-admin">🛡️ Admin Panel</Link>
        </div>

        {/* ── FEATURE CARDS ── */}
        <div style={{
          animation: 'fadeInUp 0.9s ease-out 0.5s both',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 14, maxWidth: 760, width: '100%', margin: '0 auto',
        }}>
          {[
            { icon: '📊', title: 'Semester Results', desc: 'All semesters' },
            { icon: '⭐', title: 'GPA Calculator', desc: 'Auto SGPA/CGPA' },
            { icon: '🖨️', title: 'Print Marksheet', desc: 'Download PDF' },
            { icon: '🔒', title: 'Secure Login', desc: 'JWT Protected' },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <div style={{ fontSize: '1.9rem', marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)' }}>{f.desc}</div>
            </div>
          ))}
        </div>

        {/* ── GOLD DIVIDER ── */}
        <div className="gold-divider" style={{ marginTop: 40, marginBottom: 16 }} />

        {/* ── FOOTER ── */}
        <p style={{
          fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)',
          fontFamily: "'Outfit', sans-serif", letterSpacing: '0.05em',
        }}>
          Developed by Ayan Ghazi &nbsp;·&nbsp; Roll No: 2023-301-029 &nbsp;·&nbsp; Supervised by Dr. Richa Gupta
        </p>

      </div>
    </div>
  );
}