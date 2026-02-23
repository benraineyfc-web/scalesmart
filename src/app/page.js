'use client';

import { useState } from 'react';

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    businessUrl: '',
    frustration: '',
    frustrationText: '',
    timeWasted: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  });

  const frustrationOptions = [
    { value: 'invisible-online', label: "I'm invisible on Google — no one can find me online" },
    { value: 'website-no-leads', label: "My website exists but doesn't generate any leads" },
    { value: 'manual-admin', label: "Too much manual admin — I'm doing everything myself" },
    { value: 'leads-dropping', label: "Leads come in but I'm too slow to follow up properly" },
    { value: 'marketing-not-working', label: "I've tried marketing but nothing seems to work" },
    { value: 'need-systems', label: "I know I need better systems — I just don't know where to start" },
  ];

  const timeOptions = [
    { value: '0-5', label: 'Under 5 hours — it\'s annoying but manageable' },
    { value: '5-10', label: '5–10 hours — it\'s eating into productive time' },
    { value: '10-20', label: '10–20 hours — it\'s a serious drain on my week' },
    { value: '20+', label: '20+ hours — I\'m basically working for the admin, not the business' },
  ];

  function canProceed() {
    if (currentStep === 0) return formData.businessName && formData.businessType;
    if (currentStep === 1) return formData.frustration;
    if (currentStep === 2) return formData.timeWasted;
    if (currentStep === 3) return formData.contactName && formData.contactEmail;
    return false;
  }

  async function handleSubmit() {
    if (!formData.contactName || !formData.contactEmail) return;
    setSubmitting(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (e) {
      // Still show thank you — we don't want to lose the moment
      console.error('Submit error:', e);
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  function nextStep() {
    if (currentStep === 3) {
      handleSubmit();
      return;
    }
    setCurrentStep(currentStep + 1);
  }

  return (
    <>
      <style jsx global>{`
        :root {
          --bg: #0a0a0a;
          --bg-card: #111111;
          --bg-card-hover: #1a1a1a;
          --border: #222222;
          --border-focus: #e8ff47;
          --text: #f5f5f5;
          --text-muted: #999999;
          --text-dim: #666666;
          --accent: #e8ff47;
          --accent-dim: rgba(232,255,71,0.1);
          --accent-mid: rgba(232,255,71,0.2);
          --green: #34d399;
          --red-soft: #ff6b6b;
          --radius: 12px;
          --radius-sm: 8px;
          --font-display: 'Instrument Serif', Georgia, serif;
          --font-body: 'DM Sans', -apple-system, sans-serif;
        }
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body {
          font-family: var(--font-body);
          background: var(--bg);
          color: var(--text);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }
        nav {
          position: fixed; top:0; left:0; right:0; z-index:100;
          padding: 20px 32px;
          display: flex; justify-content: space-between; align-items: center;
          background: rgba(10,10,10,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .logo { font-weight: 700; font-size: 20px; letter-spacing: -0.5px; }
        .logo span { color: var(--accent); }
        .nav-cta {
          font-size: 14px; font-weight: 600;
          padding: 10px 24px;
          background: var(--accent); color: var(--bg);
          border: none; border-radius: 100px;
          cursor: pointer; text-decoration: none;
          transition: all 0.2s;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 20px rgba(232,255,71,0.3); }
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column;
          justify-content: center; align-items: center;
          text-align: center;
          padding: 120px 24px 80px;
          position: relative;
        }
        .hero::before {
          content: '';
          position: absolute; top:0; left: 50%; transform: translateX(-50%);
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(232,255,71,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 16px 6px 8px;
          background: var(--accent-dim);
          border: 1px solid rgba(232,255,71,0.15);
          border-radius: 100px;
          font-size: 13px; font-weight: 500; color: var(--accent);
          margin-bottom: 32px;
          animation: fadeInUp 0.6s ease both;
        }
        .hero-badge::before {
          content: ''; display: block;
          width: 8px; height: 8px;
          background: var(--accent); border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .hero h1 {
          font-family: var(--font-display);
          font-size: clamp(40px, 7vw, 80px);
          line-height: 1.05;
          font-weight: 400;
          max-width: 800px;
          margin-bottom: 24px;
          animation: fadeInUp 0.6s ease 0.1s both;
        }
        .hero h1 em { font-style: italic; color: var(--accent); }
        .hero .subline {
          font-size: clamp(16px, 2.5vw, 20px);
          color: var(--text-muted);
          max-width: 560px;
          margin-bottom: 40px;
          animation: fadeInUp 0.6s ease 0.2s both;
        }
        .hero-cta {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 36px;
          background: var(--accent); color: var(--bg);
          font-size: 16px; font-weight: 600;
          border: none; border-radius: 100px;
          cursor: pointer; text-decoration: none;
          transition: all 0.25s;
          animation: fadeInUp 0.6s ease 0.3s both;
        }
        .hero-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(232,255,71,0.25); }
        .hero-proof {
          margin-top: 48px;
          display: flex; gap: 32px; align-items: center;
          font-size: 13px; color: var(--text-dim);
          animation: fadeInUp 0.6s ease 0.4s both;
        }
        .hero-proof span { display: flex; align-items: center; gap: 6px; }
        @keyframes fadeInUp {
          from { opacity:0; transform: translateY(20px); }
          to { opacity:1; transform: translateY(0); }
        }
        .problems {
          padding: 80px 24px;
          max-width: 900px;
          margin: 0 auto;
        }
        .section-label {
          font-size: 12px; font-weight: 600;
          text-transform: uppercase; letter-spacing: 2px;
          color: var(--accent);
          margin-bottom: 16px;
        }
        .problems h2, .how-it-works h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.15;
          margin-bottom: 48px;
        }
        .problem-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }
        .problem-card {
          padding: 28px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          transition: all 0.2s;
        }
        .problem-card:hover { border-color: var(--border-focus); background: var(--bg-card-hover); }
        .problem-icon { font-size: 24px; margin-bottom: 16px; }
        .problem-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
        .problem-card p { font-size: 14px; color: var(--text-muted); line-height: 1.5; }
        .how-it-works {
          padding: 80px 24px;
          max-width: 900px;
          margin: 0 auto;
        }
        .steps { display: flex; flex-direction: column; }
        .step {
          display: flex; gap: 24px;
          padding: 32px 0;
          border-bottom: 1px solid var(--border);
        }
        .step:first-child { border-top: 1px solid var(--border); }
        .step-num {
          font-family: var(--font-display);
          font-size: 48px;
          color: var(--accent);
          line-height: 1;
          min-width: 60px;
        }
        .step-content h3 { font-size: 18px; font-weight: 600; margin-bottom: 6px; }
        .step-content p { font-size: 15px; color: var(--text-muted); }
        .form-section {
          padding: 80px 24px;
          max-width: 640px;
          margin: 0 auto;
        }
        .form-section h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.15;
          margin-bottom: 12px;
          text-align: center;
        }
        .form-sub {
          text-align: center;
          color: var(--text-muted);
          margin-bottom: 40px;
          font-size: 16px;
        }
        .form-container {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 40px;
          position: relative;
          overflow: hidden;
        }
        .progress-bar {
          display: flex; gap: 6px;
          margin-bottom: 32px;
        }
        .progress-dot {
          flex:1; height: 4px;
          background: var(--border);
          border-radius: 100px;
          transition: background 0.3s;
        }
        .progress-dot.active { background: var(--accent); }
        .form-step h3 { font-size: 20px; font-weight: 600; margin-bottom: 8px; }
        .step-desc { font-size: 14px; color: var(--text-muted); margin-bottom: 24px; }
        .option-group { display: flex; flex-direction: column; gap: 10px; }
        .option-card {
          display: flex; align-items: center; gap: 14px;
          padding: 16px 20px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.15s;
          font-size: 15px;
          color: var(--text);
        }
        .option-card:hover { border-color: var(--text-dim); background: rgba(255,255,255,0.02); }
        .option-card.selected { border-color: var(--accent); background: var(--accent-dim); }
        .option-radio {
          width: 20px; height: 20px;
          border: 2px solid var(--border);
          border-radius: 50%;
          position: relative;
          flex-shrink: 0;
          transition: all 0.15s;
        }
        .option-card.selected .option-radio { border-color: var(--accent); }
        .option-card.selected .option-radio::after {
          content: '';
          position: absolute; top: 3px; left: 3px;
          width: 10px; height: 10px;
          background: var(--accent);
          border-radius: 50%;
        }
        .form-input {
          width: 100%;
          padding: 14px 18px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s;
        }
        .form-input:focus { border-color: var(--accent); }
        .form-input::placeholder { color: var(--text-dim); }
        .input-group { margin-bottom: 16px; }
        .input-group label {
          display: block;
          font-size: 13px; font-weight: 500; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .form-nav {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 32px;
        }
        .btn-back {
          font-size: 14px; font-weight: 500;
          color: var(--text-muted);
          background: none; border: none;
          cursor: pointer; padding: 10px 0;
          transition: color 0.2s;
          font-family: var(--font-body);
        }
        .btn-back:hover { color: var(--text); }
        .btn-next {
          font-size: 14px; font-weight: 600;
          padding: 12px 28px;
          background: var(--accent); color: var(--bg);
          border: none; border-radius: 100px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: var(--font-body);
        }
        .btn-next:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(232,255,71,0.25); }
        .btn-next:disabled { opacity: 0.3; cursor: not-allowed; transform: none; box-shadow: none; }
        .thank-you { text-align: center; padding: 60px 40px; }
        .check-circle {
          width: 64px; height: 64px;
          background: var(--accent-dim);
          border: 2px solid var(--accent);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 24px;
        }
        .thank-you h3 {
          font-family: var(--font-display);
          font-size: 28px;
          margin-bottom: 12px;
        }
        .thank-you p {
          color: var(--text-muted);
          font-size: 15px;
          max-width: 400px;
          margin: 0 auto 8px;
        }
        .trust {
          padding: 60px 24px;
          text-align: center;
        }
        .trust-items {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
          max-width: 700px;
          margin: 0 auto;
        }
        .trust-item {
          font-size: 14px; color: var(--text-dim);
          display: flex; align-items: center; gap: 8px;
        }
        footer {
          padding: 40px 24px;
          text-align: center;
          border-top: 1px solid var(--border);
          font-size: 13px;
          color: var(--text-dim);
        }
        @media (max-width: 640px) {
          nav { padding: 16px 20px; }
          .logo { font-size: 18px; }
          .nav-cta { padding: 8px 18px; font-size: 13px; }
          .hero { padding: 100px 20px 60px; }
          .hero-proof { flex-direction: column; gap: 12px; }
          .problem-grid { grid-template-columns: 1fr; }
          .step { flex-direction: column; gap: 12px; }
          .step-num { font-size: 36px; min-width: auto; }
          .form-container { padding: 28px 20px; }
          .trust-items { flex-direction: column; gap: 16px; }
        }
      `}</style>

      <nav>
        <div className="logo">Scale<span>Smart</span></div>
        <a href="#form" className="nav-cta">Get Your Free Assessment →</a>
      </nav>

      <section className="hero">
        <div className="hero-badge">Free growth assessment — takes 2 minutes</div>
        <h1>Find out what's <em>actually</em> holding your business back</h1>
        <p className="subline">Most small businesses are losing money in places they can't see. We find the leaks, show you the fix, and help you grow — using AI and systems that actually work.</p>
        <a href="#form" className="hero-cta">
          Start Your Free Assessment
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <div className="hero-proof">
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
            UK-based
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
            No commitment
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
            Response within 24 hours
          </span>
        </div>
      </section>

      <section className="problems">
        <div className="section-label">Sound familiar?</div>
        <h2>These are the things costing you thousands every month</h2>
        <div className="problem-grid">
          <div className="problem-card">
            <div className="problem-icon">👻</div>
            <h3>Invisible online</h3>
            <p>Your competitors show up on Google. You don't. Every day that continues, they're taking your customers.</p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🕳️</div>
            <h3>Website doesn't convert</h3>
            <p>You've got a website — it just doesn't do anything. No leads, no calls, no bookings. It's a digital brochure collecting dust.</p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">⏰</div>
            <h3>Drowning in admin</h3>
            <p>You spend hours on things that should be automated — chasing invoices, manual follow-ups, copy-pasting between apps.</p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🚰</div>
            <h3>Leads falling through cracks</h3>
            <p>People enquire, but by the time you respond they've gone elsewhere. Your follow-up is slow, manual, or non-existent.</p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🤷</div>
            <h3>Marketing that doesn't work</h3>
            <p>You've tried posting on social media, maybe run a few ads — but nothing measurable came from it. Money in, nothing back.</p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🎩</div>
            <h3>Wearing every hat</h3>
            <p>You're the CEO, the marketer, the admin, the customer service rep. There's no system — just you doing everything.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-label">How it works</div>
        <h2>From stuck to clear in 3 steps</h2>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-content">
              <h3>Tell us about your business</h3>
              <p>Answer 4 quick questions below. Takes 2 minutes. No payment, no commitment — just enough for us to understand where you are.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-content">
              <h3>We review your setup</h3>
              <p>Within 24 hours, we'll look at your online presence, your systems, and your competition. We'll send you specific, useful observations — not a generic sales pitch.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-content">
              <h3>Get a clear growth plan</h3>
              <p>If there's a fit, we'll propose exactly what to fix and how. If not, you'll still walk away with genuine insights about your business. No hard sell, ever.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="form-section" id="form">
        <h2>Let's find your growth opportunities</h2>
        <p className="form-sub">4 questions. 2 minutes. Completely free.</p>

        <div className="form-container">
          {!submitted && (
            <>
              <div className="progress-bar">
                {[0,1,2,3].map(i => (
                  <div key={i} className={`progress-dot ${i <= currentStep ? 'active' : ''}`} />
                ))}
              </div>

              {currentStep === 0 && (
                <div className="form-step">
                  <h3>What does your business do?</h3>
                  <p className="step-desc">Just the basics — we'll use this to tailor our review.</p>
                  <div className="input-group">
                    <label>Business name</label>
                    <input type="text" className="form-input" placeholder="e.g. Smith's Plumbing, The Yoga Studio"
                      value={formData.businessName}
                      onChange={e => setFormData({...formData, businessName: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>What do you do? (one line is fine)</label>
                    <input type="text" className="form-input" placeholder="e.g. Residential electrician, Hair salon, Marketing agency"
                      value={formData.businessType}
                      onChange={e => setFormData({...formData, businessType: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Website URL (if you have one)</label>
                    <input type="url" className="form-input" placeholder="e.g. www.yourbusiness.co.uk"
                      value={formData.businessUrl}
                      onChange={e => setFormData({...formData, businessUrl: e.target.value})} />
                  </div>
                  <div className="form-nav">
                    <div />
                    <button className="btn-next" disabled={!canProceed()} onClick={nextStep}>Continue →</button>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="form-step">
                  <h3>What's your biggest frustration right now?</h3>
                  <p className="step-desc">Pick the one that costs you the most time or money.</p>
                  <div className="option-group">
                    {frustrationOptions.map(opt => (
                      <div key={opt.value}
                        className={`option-card ${formData.frustration === opt.value ? 'selected' : ''}`}
                        onClick={() => setFormData({...formData, frustration: opt.value, frustrationText: opt.label})}>
                        <div className="option-radio" />
                        <span>{opt.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="form-nav">
                    <button className="btn-back" onClick={() => setCurrentStep(0)}>← Back</button>
                    <button className="btn-next" disabled={!canProceed()} onClick={nextStep}>Continue →</button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <h3>How much time per week does this waste?</h3>
                  <p className="step-desc">Be honest — even a rough guess helps us understand the cost.</p>
                  <div className="option-group">
                    {timeOptions.map(opt => (
                      <div key={opt.value}
                        className={`option-card ${formData.timeWasted === opt.value ? 'selected' : ''}`}
                        onClick={() => setFormData({...formData, timeWasted: opt.value})}>
                        <div className="option-radio" />
                        <span>{opt.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="form-nav">
                    <button className="btn-back" onClick={() => setCurrentStep(1)}>← Back</button>
                    <button className="btn-next" disabled={!canProceed()} onClick={nextStep}>Continue →</button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <h3>Where should we send your results?</h3>
                  <p className="step-desc">We'll review your business and get back within 24 hours. No spam, no mailing lists.</p>
                  <div className="input-group">
                    <label>Your name</label>
                    <input type="text" className="form-input" placeholder="First and last name"
                      value={formData.contactName}
                      onChange={e => setFormData({...formData, contactName: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Email address</label>
                    <input type="email" className="form-input" placeholder="you@business.co.uk"
                      value={formData.contactEmail}
                      onChange={e => setFormData({...formData, contactEmail: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Phone / WhatsApp (optional — but fastest way to reach you)</label>
                    <input type="tel" className="form-input" placeholder="07xxx xxx xxx"
                      value={formData.contactPhone}
                      onChange={e => setFormData({...formData, contactPhone: e.target.value})} />
                  </div>
                  <div className="form-nav">
                    <button className="btn-back" onClick={() => setCurrentStep(2)}>← Back</button>
                    <button className="btn-next" disabled={!canProceed() || submitting} onClick={nextStep}>
                      {submitting ? 'Submitting...' : 'Submit My Assessment →'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {submitted && (
            <div className="thank-you">
              <div className="check-circle">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e8ff47" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <h3>You're in. We're on it.</h3>
              <p>We've received your details and we're already looking at your business. Expect a personal response within 24 hours.</p>
              <p style={{marginTop: '16px', fontSize: '14px'}}>In the meantime — keep an eye on your inbox. We'll send you something useful based on what you told us.</p>
            </div>
          )}
        </div>
      </section>

      <section className="trust">
        <div className="trust-items">
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Your data stays private
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            24-hour response
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
            Founded by a real human, not an agency
          </div>
          <div className="trust-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
            No hard sell. Ever.
          </div>
        </div>
      </section>

      <footer>
        © 2026 ScaleSmart. Built to help small businesses grow.
      </footer>
    </>
  );
}
