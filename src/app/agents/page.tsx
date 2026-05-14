'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

function AgentAnimation() {
  const steps = [
    { key: 'OBSERVE', val: 'reading inbox · 24 threads' },
    { key: 'PLAN', val: 'classify → triage → respond' },
    { key: 'ACT', val: 'drafting · tone: supportive' },
    { key: 'VERIFY', val: 'policy check · 7/7 ✓' },
    { key: 'LEARN', val: 'preference · confidence 0.94' },
  ];
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % steps.length), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="live-card">
      <div className="live-card-top-line"></div>
      <div className="live-card-header">
        <span className="gt-overline">AGENT · SUPPORT-TRIAGE</span>
        <span className="live-card-status">● RUNNING</span>
      </div>
      <div id="agent-steps">
        {steps.map((s, i) => (
          <div key={i} className={`agent-step${i === current ? ' active' : ''}`}>
            <span className="agent-step-num">{i + 1}</span>
            <div>
              <div className="agent-step-key">{s.key}</div>
              <div className="agent-step-val">{s.val}</div>
            </div>
            {i === current && <span className="pipeline-cursor" style={{ marginLeft: 'auto' }}>▮</span>}
          </div>
        ))}
      </div>
      <div className="live-card-footer">
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>loop · 1.8s/cycle</span>
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>42 tasks · 0 escalations</span>
      </div>
    </div>
  );
}

const cases = [
  { label: 'Sales outbound', kpi: ['+38% reply rate', '-60% prep time', '240 accounts/day'], trace: ['enrich company from domain', 'score ICP fit · 0.82', 'draft sequence · 3 touches', 'schedule in sender inbox', 'log to HubSpot'] },
  { label: 'Support triage', kpi: ['92% auto-resolved', '< 90s first response', '24/7 coverage'], trace: ['read ticket · extract intent', 'lookup order · #48291', 'check policy · refund eligible', 'execute refund · stripe', 'reply + close ticket'] },
  { label: 'Finance reconciliation', kpi: ['-94% manual effort', '0 missed discrepancies', '1.2s per tx'], trace: ['fetch bank statement', 'match against ledger', 'flag 3 anomalies', 'open exception tickets', 'notify controller'] },
  { label: 'Data analyst', kpi: ['Ad-hoc Q&A', 'NL → SQL', 'Charts + narrative'], trace: ['parse · "Q3 churn"', 'gen SQL · validate', 'run against warehouse', 'compute cohort deltas', 'write + cite'] },
];

function AgentCases() {
  const [active, setActive] = useState(0);
  const c = cases[active];
  return (
    <div className="agent-cases-grid">
      <div className="agent-case-tabs">
        {cases.map((ca, i) => (
          <button key={i} className={`agent-case-tab${i === active ? ' active' : ''}`} onClick={() => setActive(i)}>
            {ca.label}{i === active ? <span> →</span> : null}
          </button>
        ))}
      </div>
      <div className="agent-case-panel">
        <div className="agent-case-content">
          <div>
            <span className="gt-overline">OUTCOMES</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
              {c.kpi.map(k => <div key={k} className="agent-kpi">{k}</div>)}
            </div>
          </div>
          <div>
            <span className="gt-overline">EXECUTION TRACE</span>
            <div className="agent-trace" style={{ marginTop: '14px' }}>
              {c.trace.map((t, i) => (
                <div key={i} className="agent-trace-line">
                  <span className="agent-trace-num">{String(i + 1).padStart(2, '0')} ▸ </span>{t} <span className="agent-trace-check">✓</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgentsPage() {
  return (
    <>
      <section className="page-hero" style={{ background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.35 }}></div>
        <div className="page-hero-inner" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <div style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', marginBottom: '24px', padding: '6px 12px', background: 'rgba(255,46,126,0.1)', border: '1px solid rgba(255,46,126,0.4)', borderRadius: '999px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '999px', background: 'var(--gt-magenta)', boxShadow: '0 0 8px var(--gt-magenta)' }}></span>
              <span className="gt-overline" style={{ color: 'var(--gt-magenta)' }}>NEW · AUTONOMOUS AGENTS</span>
            </div>
            <h1 className="page-hero-h1" style={{ marginTop: 0 }}>Agents that <span className="gt-gradient-text">think,</span><br />act, and <span style={{ color: '#FFFFFF' }}>learn.</span></h1>
            <p className="page-hero-para">Goal-driven AI agents that plan multi-step work, call your tools, and hand off to humans only when it matters.</p>
            <div className="page-hero-cta">
              <Link href="/contact" className="gt-btn gt-btn-primary gt-btn-lg">Launch an agent →</Link>
              <Link href="/insights" className="gt-btn gt-btn-secondary gt-btn-lg">See playbooks</Link>
            </div>
          </div>
          <AgentAnimation />
        </div>
      </section>

      <section className="page-section page-section-dark">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 01 — CAPABILITIES</span></div>
            <h2 className="page-section-title">Six traits of a production<br />grade agent.</h2>
            <p className="page-section-sub">What separates an assistant that demos well from one that holds up at scale.</p>
          </div>
          <div className="grid-2col" style={{ gridTemplateColumns: 'repeat(3,1fr)' }} data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { icon: '◆', num: '01 / 06', title: 'Multi-step planning', body: 'Decompose goals into tool calls, re-plan when the world changes.' },
              { icon: '⌘', num: '02 / 06', title: 'Tool use', body: 'Native access to 120+ integrations: Gmail, Stripe, Slack, Notion, your API.' },
              { icon: '◎', num: '03 / 06', title: 'Memory & state', body: 'Durable threads across sessions. Context survives restarts.' },
              { icon: '▲', num: '04 / 06', title: 'Guardrails', body: 'Policy-as-code. Block, require-approval, or fall back on any action.' },
              { icon: '⇄', num: '05 / 06', title: 'Hand-off', body: 'Escalate to a human with full context. One-click approval.' },
              { icon: '◉', num: '06 / 06', title: 'Observability', body: 'Every thought, call, and cost — traced and replayable.' },
            ].map(c => (
              <div key={c.title} className="grid-flow-card" style={{ minHeight: '220px', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '32px', color: '#FFFFFF' }}>{c.icon}</span>
                  <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>{c.num}</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 500, color: 'var(--fg-1)', margin: 0 }}>{c.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--fg-3)', lineHeight: 1.55, marginTop: '10px' }}>{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 02 — USE CASES</span></div>
            <h2 className="page-section-title">Agents already shipping in production.</h2>
            <p className="page-section-sub">Pick a workflow. See exactly what the agent does on every cycle.</p>
          </div>
          <AgentCases />
        </div>
      </section>

      <section className="page-section page-section-void" style={{ position: 'relative', overflow: 'hidden', paddingTop: '100px', paddingBottom: '100px' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="service-cta-box" data-aos="fade-up" data-aos-duration="800">
          <h2 className="service-cta-title">Ready to deploy your first agent?</h2>
          <p className="service-cta-sub">Start with one workflow. We ship it in two weeks.</p>
          <div className="service-cta-btns">
            <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-lg">Book a meeting →</a>
            <Link href="/contact" className="gt-btn gt-btn-secondary gt-btn-lg">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
