'use client';
import { useState } from 'react';

const posts = [
  { c: 'ESSAY', t: 'The smallest model that moves a number', d: 'Why we start with logistic regression before reaching for GPT-4. A piece on model selection under real cost constraints.', date: '2026-04-02', read: '6 min', author: 'Waqar Azmat', tag: 'ML' },
  { c: 'CASE STUDY', t: "Orion Retail's chatbot hit 92% auto-resolve in 21 days", d: 'RAG over 1,200 product pages + order history. Zero hallucinations by design.', date: '2026-03-18', read: '7 min', author: 'Waqar Azmat', tag: 'CHATBOT' },
  { c: 'FIELD NOTES', t: 'Three guardrail patterns for agents in production', d: 'Policy-as-code, require-approval, and fall-back modes — the three we end up using on every deploy.', date: '2026-03-04', read: '5 min', author: 'Waqar Azmat', tag: 'AGENTS' },
  { c: 'ESSAY', t: "Why we don't ship demos", d: "A demo is the wrong artifact. Here's the single document we ship on day 7 instead.", date: '2026-02-21', read: '4 min', author: 'Waqar Azmat', tag: 'PROCESS' },
  { c: 'CASE STUDY', t: 'Meridian Ag: +38% yield forecast accuracy', d: 'A TensorFlow model trained on soil + weather + satellite data. Deployed in 14 days.', date: '2026-02-08', read: '9 min', author: 'Waqar Azmat', tag: 'ML' },
  { c: 'FIELD NOTES', t: 'The n8n patterns we reach for first', d: 'Six node compositions that show up in 80% of our automation deploys.', date: '2026-01-24', read: '6 min', author: 'Waqar Azmat', tag: 'AUTOMATION' },
];

const tags = ['ALL', 'AUTOMATION', 'CHATBOT', 'ML', 'AGENTS', 'PROCESS'];

export default function InsightsPage() {
  const [filter, setFilter] = useState('ALL');
  const filtered = filter === 'ALL' ? posts : posts.filter(p => p.tag === filter);

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: '60px', background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto' }}>
          <span className="gt-overline">/ INSIGHTS</span>
          <h1 className="page-hero-h1" style={{ maxWidth: '880px', marginTop: '16px', marginBottom: '24px' }}>Field notes from <span className="gt-gradient-text">production.</span></h1>
          <p style={{ fontSize: '18px', lineHeight: 1.55, color: 'var(--fg-2)', maxWidth: '620px' }}>Case studies, essays, and the patterns we reach for. Written between deploys.</p>
        </div>
      </section>

      <section style={{ padding: '40px 32px 60px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="insights-featured" data-aos="fade-up" data-aos-duration="700">
            <div className="insights-featured-grid">
              <div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
                  <span className="gt-overline" style={{ color: 'var(--gt-magenta)' }}>★ FEATURED · CASE STUDY</span>
                  <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>2026-04-12 · 8 min</span>
                </div>
                <h2 className="insights-featured-title">How Northbound cut 94% of manual reconciliation</h2>
                <p style={{ fontSize: '16px', lineHeight: 1.6, color: 'var(--fg-2)', margin: '0 0 24px' }}>An n8n flow + a small classifier replaced 22 hours/week of finance work at a Belgian logistics operator.</p>
                <span style={{ fontFamily: 'var(--ff-display)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF', letterSpacing: '0.04em', textTransform: 'uppercase' }}>READ CASE →</span>
              </div>
              <div className="metrics-panel">
                <span className="gt-overline">DEPLOY METRICS</span>
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[{ val: '-94%', label: 'MANUAL WORK' }, { val: '€280k', label: 'ANNUAL SAVINGS' }, { val: '14 DAYS', label: 'DATA TO DEPLOY' }].map((m, i) => (
                    <div key={m.label} style={i < 2 ? { paddingBottom: '12px', borderBottom: '1px dashed var(--gt-stroke)' } : {}}>
                      <div style={{ fontFamily: 'var(--ff-display)', fontSize: '30px', fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.02em' }}>{m.val}</div>
                      <div className="gt-overline" style={{ color: 'var(--fg-muted)', marginTop: '4px' }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '20px 32px 120px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="insights-filter-bar" data-aos="fade-up" data-aos-duration="600">
            {tags.map(tag => (
              <button key={tag} className={`filter-chip${filter === tag ? ' active' : ''}`} onClick={() => setFilter(tag)}>{tag}</button>
            ))}
          </div>
          <div className="grid-2col" style={{ gap: '16px', background: 'none', border: 'none' }} data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {filtered.map(p => (
              <article key={p.t} className="insights-article">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span className="gt-overline">{p.c}</span>
                  <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>{p.date}</span>
                </div>
                <h3 className="insights-article-title">{p.t}</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--fg-3)', margin: '0 0 24px' }}>{p.d}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--gt-stroke)' }}>
                  <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>{p.author} · {p.read}</span>
                  <span className="gt-mono" style={{ fontSize: '11px', color: '#FFFFFF', letterSpacing: '0.12em' }}>{p.tag} →</span>
                </div>
              </article>
            ))}
          </div>

          <div className="newsletter-box" data-aos="fade-up" data-aos-duration="700">
            <div className="newsletter-grid">
              <div>
                <span className="gt-overline">/ NEWSLETTER</span>
                <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '32px', fontWeight: 500, color: 'var(--fg-1)', margin: '12px 0 8px', letterSpacing: '-0.02em' }}>One email per deploy.</h3>
                <p style={{ fontSize: '14px', color: 'var(--fg-3)', margin: 0 }}>No spam. No &quot;thought leadership.&quot; Just what we shipped, what broke, what we learned.</p>
              </div>
              <div className="newsletter-input-row">
                <input className="newsletter-input" type="email" placeholder="you@company.com" />
                <button className="gt-btn gt-btn-primary gt-btn-md">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
