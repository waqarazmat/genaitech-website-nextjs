'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

function PipelineAnimation() {
  const steps = ['Gmail · new email', 'Classify intent · GPT-4', 'Enrich · Clearbit', 'Score · ICP fit 0.8+', 'Push · HubSpot'];
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % steps.length), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="live-card" id="pipeline-card">
      <div className="live-card-top-line"></div>
      <div className="live-card-header">
        <span className="gt-overline">PIPELINE · INBOUND-LEADS</span>
        <span className="live-card-status">● LIVE · 1247 runs/day</span>
      </div>
      <div id="pipeline-nodes">
        {steps.map((label, i) => (
          <div key={i} className={`pipeline-node${i === current ? ' active' : ''}`}>
            <span className="pipeline-node-num">{i + 1}</span>
            <span className="pipeline-node-label">{label}</span>
            {i < current && <span className="pipeline-node-check">✓</span>}
            {i === current && <span className="pipeline-cursor">▮</span>}
          </div>
        ))}
      </div>
      <div className="live-card-footer">
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>avg run · 2.4s</span>
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>success · 99.7%</span>
      </div>
    </div>
  );
}

function ROICalculator() {
  const [hours, setHours] = useState(20);
  const rate = 45;
  const weekly = hours * rate;
  const annual = weekly * 52;
  return (
    <div className="roi-card" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
      <div>
        <div className="gt-overline">HOURS / WEEK ACROSS TEAM</div>
        <div className="roi-num">{hours}<span className="roi-unit"> h</span></div>
        <input type="range" className="roi-slider" min={1} max={200} value={hours} onChange={e => setHours(+e.target.value)} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>1h</span>
          <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>200h</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div className="roi-row"><div className="gt-overline">WEEKLY COST</div><div className="roi-row-val">€{weekly.toLocaleString()}</div></div>
        <div className="roi-row"><div className="gt-overline">ANNUAL COST</div><div className="roi-row-val">€{annual.toLocaleString()}</div></div>
        <div className="roi-row highlight"><div className="gt-overline">YOUR AUTOMATION TYPICALLY PAYS FOR ITSELF IN</div><div className="roi-row-val">&lt; 3 months</div></div>
      </div>
    </div>
  );
}

const integrations = ['GMAIL','SLACK','NOTION','STRIPE','HUBSPOT','CALENDAR','LINKEDIN','SHOPIFY','GITHUB','JIRA','ZENDESK','AIRTABLE','DISCORD','TELEGRAM','TWILIO','OPENAI','CLEARBIT'];

export default function AutomationPage() {
  return (
    <>
      <section className="page-hero" style={{ background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.35 }}></div>
        <div className="page-hero-inner">
          <div>
            <span className="gt-overline">/ 01 — AI AUTOMATION</span>
            <h1 className="page-hero-h1">Boring work,<br /><span style={{ color: '#FFFFFF' }}>automated.</span></h1>
            <p className="page-hero-para">n8n pipelines wired into your stack — Gmail, Slack, Stripe, Notion, your API. Running 24/7, self-healing, observable.</p>
            <div className="page-hero-cta">
              <Link href="/contact" className="gt-btn gt-btn-primary gt-btn-lg">Start a flow →</Link>
              <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-secondary gt-btn-lg">See a demo</a>
            </div>
            <div className="page-hero-stats">
              <div><div className="page-stat-num">120+</div><div className="page-stat-label">INTEGRATIONS</div></div>
              <div><div className="page-stat-num">20h/wk</div><div className="page-stat-label">SAVED AVG</div></div>
              <div><div className="page-stat-num">7 days</div><div className="page-stat-label">TO SHIP</div></div>
            </div>
          </div>
          <PipelineAnimation />
        </div>
      </section>

      <section className="page-section page-section-dark">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 01 — PLAYBOOKS</span></div>
            <h2 className="page-section-title">Flows we&apos;ve shipped<br />more than once.</h2>
            <p className="page-section-sub">These ship fast because we&apos;ve run the same pattern many times. The last 20% is your customization.</p>
          </div>
          <div className="grid-2col" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { num: '/ 01 — SALES', metric: '▲ 3min → 8s', title: 'Inbound lead routing', chips: ['Gmail','Clearbit','HubSpot','Slack'] },
              { num: '/ 02 — OPS', metric: '▲ -94% manual', title: 'Invoice reconciliation', chips: ['Stripe','QuickBooks','Xero'] },
              { num: '/ 03 — HR', metric: '▲ 180 → 12 to review', title: 'Candidate screening', chips: ['LinkedIn','Greenhouse','Notion'] },
              { num: '/ 04 — MARKETING', metric: '▲ 1 → 7 assets', title: 'Content repurposing', chips: ['YouTube','LinkedIn','Twitter'] },
            ].map(f => (
              <div key={f.title} className="grid-flow-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="gt-overline">{f.num}</span>
                  <span className="grid-flow-metric">{f.metric}</span>
                </div>
                <h3 className="grid-flow-title">{f.title}</h3>
                <div className="grid-flow-chips">
                  {f.chips.map(c => <span key={c} className="gt-mono" style={{ fontSize: '10px', padding: '4px 10px', background: 'var(--gt-surface-2)', border: '1px solid var(--gt-stroke)', borderRadius: '999px', color: 'var(--fg-3)', letterSpacing: '0.08em' }}>{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 02 — CONNECTS TO</span></div>
            <h2 className="page-section-title">120+ tools out of the box.</h2>
            <p className="page-section-sub">If you use it, we can wire it. If we haven&apos;t seen it, we&apos;ll build the adapter.</p>
          </div>
          <div className="integrations-grid" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {integrations.map(i => <div key={i} className="integration-cell"><span>{i}</span></div>)}
            <div className="integration-cell"><span style={{ color: '#FFFFFF' }}>+ 103 MORE</span></div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-void" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.2 }}></div>
        <div className="page-section-inner" style={{ position: 'relative' }}>
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 03 — ROI CALCULATOR</span></div>
            <h2 className="page-section-title">What does boring work cost you?</h2>
            <p className="page-section-sub">Slide to your team&apos;s weekly hours lost to manual work.</p>
          </div>
          <ROICalculator />
        </div>
      </section>

      <section className="page-section page-section-void" style={{ position: 'relative', overflow: 'hidden', paddingTop: '100px', paddingBottom: '100px' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="service-cta-box" data-aos="fade-up" data-aos-duration="800">
          <h2 className="service-cta-title">Ship your first flow in 7 days.</h2>
          <p className="service-cta-sub">One workflow, scoped, priced, deployed.</p>
          <div className="service-cta-btns">
            <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-lg">Book a meeting →</a>
            <Link href="/contact" className="gt-btn gt-btn-secondary gt-btn-lg">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
