'use client';
import { useEffect } from 'react';
import Link from 'next/link';

function MLChart() {
  useEffect(() => {
    const actualPath = document.getElementById('ml-actual') as unknown as SVGPathElement;
    const forecastPath = document.getElementById('ml-forecast') as unknown as SVGPathElement;
    const dot = document.getElementById('ml-dot') as unknown as SVGCircleElement;
    if (!actualPath || !forecastPath || !dot) return;
    const pts = Array.from({ length: 30 }, (_, i) => {
      const x = 20 + i * 18;
      const a = 200 - Math.sin(i * 0.4) * 40 - i * 3;
      const f = 200 - Math.sin((i + 5) * 0.4) * 42 - (i + 5) * 3;
      return { x, a, f };
    });
    actualPath.setAttribute('d', pts.slice(0, 22).map((p, i) => (i === 0 ? 'M' : 'L') + p.x + ' ' + p.a).join(' '));
    forecastPath.setAttribute('d', pts.slice(21).map((p, i) => (i === 0 ? 'M' : 'L') + p.x + ' ' + p.f).join(' '));
    let t = 0;
    const iv = setInterval(() => {
      const p = pts[t];
      dot.setAttribute('cx', String(p.x));
      dot.setAttribute('cy', String(t < 22 ? p.a : p.f));
      dot.setAttribute('fill', t < 22 ? 'var(--gt-cyan)' : 'var(--gt-magenta)');
      t = (t + 1) % 30;
    }, 150);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="ml-chart-card">
      <div className="ml-chart-top"></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <span className="gt-overline">MODEL · CHURN-FORECAST-V3</span>
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>● TRAINING</span>
      </div>
      <svg id="ml-chart-svg" viewBox="0 0 580 260" style={{ width: '100%' }}>
        {[40, 80, 120, 160, 200, 240].map(y => <line key={y} x1="20" y1={y} x2="560" y2={y} stroke="var(--gt-stroke)" strokeWidth="1" />)}
        <path id="ml-actual" stroke="var(--gt-cyan)" strokeWidth="2" fill="none" />
        <path id="ml-forecast" stroke="var(--gt-magenta)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
        <line x1="398" y1="20" x2="398" y2="240" stroke="var(--fg-muted)" strokeWidth="1" strokeDasharray="2 4" />
        <text x="404" y="32" fill="var(--fg-muted)" fontSize="10" fontFamily="JetBrains Mono">NOW</text>
        <circle id="ml-dot" r="4" fill="var(--gt-cyan)"><animate attributeName="r" values="3;6;3" dur="1s" repeatCount="indefinite" /></circle>
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--gt-stroke)' }}>
        <span className="gt-mono" style={{ fontSize: '11px', color: '#FFFFFF' }}>━ actual</span>
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-magenta)' }}>╌ forecast (90d)</span>
        <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>MAPE 4.2%</span>
      </div>
    </div>
  );
}

export default function MachineLearningPage() {
  return (
    <>
      <section className="page-hero" style={{ background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.35 }}></div>
        <div className="page-hero-inner">
          <div>
            <span className="gt-overline" style={{ color: 'var(--gt-magenta)' }}>/ 03 — MACHINE LEARNING</span>
            <h1 className="page-hero-h1">Models that<br /><span style={{ color: '#FFFFFF' }}>earn their</span> cost.</h1>
            <p className="page-hero-para">Sentiment, anomaly detection, forecasting, classification — trained on your data, on your infra, benchmarked against a ROI target.</p>
            <div className="page-hero-cta">
              <Link href="/contact" className="gt-btn gt-btn-primary gt-btn-lg">Brief a model →</Link>
              <Link href="/insights" className="gt-btn gt-btn-secondary gt-btn-lg">See benchmarks</Link>
            </div>
          </div>
          <MLChart />
        </div>
      </section>

      <section className="page-section page-section-dark">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 01 — CAPABILITIES</span></div>
            <h2 className="page-section-title">Four models. Infinite tuning.</h2>
            <p className="page-section-sub">These are the archetypes. Yours will be trained on your data, for your metric.</p>
          </div>
          <div className="grid-2col" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { title: 'Sentiment analysis', body: 'Classify reviews, tickets, social posts as positive/neutral/negative plus fine-grained emotion. Multilingual.', num: '92%', label: 'F1 SCORE' },
              { title: 'Anomaly detection', body: 'Flag outliers in transactions, server logs, sensor readings. Low false-positive tuning.', num: '0.3%', label: 'FALSE POSITIVE' },
              { title: 'Forecasting', body: 'Time-series models for demand, churn, revenue. Daily/weekly/monthly horizons.', num: '4.2%', label: 'MAPE' },
              { title: 'Custom classifiers', body: 'Bring labeled data. We train scikit or TF models, benchmark vs baseline, ship in a container.', num: '99.7%', label: 'PRECISION' },
            ].map(c => (
              <div key={c.title} className="ml-cap-card">
                <div>
                  <h3 className="ml-cap-title">{c.title}</h3>
                  <p className="ml-cap-body">{c.body}</p>
                </div>
                <div className="ml-cap-metric">
                  <div className="ml-cap-num">{c.num}</div>
                  <div className="gt-overline" style={{ color: 'var(--fg-muted)', marginTop: '4px' }}>{c.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 02 — HOW IT SHIPS</span></div>
            <h2 className="page-section-title">From raw data to running model.</h2>
            <p className="page-section-sub">A fixed seven-stage pipeline. Predictable, auditable, reproducible.</p>
          </div>
          <div className="ml-pipeline" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { idx: '01', key: 'AUDIT', val: 'Your data · signal?' },
              { idx: '02', key: 'LABEL', val: 'Gold set · 1k+' },
              { idx: '03', key: 'TRAIN', val: 'Baseline → tuned' },
              { idx: '04', key: 'EVAL', val: 'Precision/recall' },
              { idx: '05', key: 'DEPLOY', val: 'Container · API' },
              { idx: '06', key: 'MONITOR', val: 'Drift alarms' },
              { idx: '07', key: 'RETRAIN', val: 'Weekly cadence' },
            ].map(s => (
              <div key={s.idx} className="ml-pipeline-step">
                <div className="ml-step-idx">{s.idx}</div>
                <div className="ml-step-key">{s.key}</div>
                <div className="ml-step-val">{s.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-void">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 03 — STACK</span></div>
            <h2 className="page-section-title">The right tool for the job.</h2>
            <p className="page-section-sub">We pick the smallest model that moves a number. Portable, open-source where possible.</p>
          </div>
          <div className="grid-4col" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { abbr: 'TF', name: 'TensorFlow', role: 'Deep models, vision' },
              { abbr: 'SK', name: 'scikit-learn', role: 'Classical ML, baselines' },
              { abbr: 'OAI', name: 'OpenAI', role: 'Embeddings, zero-shot' },
              { abbr: 'DK', name: 'Docker', role: 'Reproducible deploys' },
            ].map(s => (
              <div key={s.name} className="stack-card">
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '28px', color: '#FFFFFF', letterSpacing: '-0.02em' }}>{s.abbr}</div>
                <div className="stack-card-name">{s.name}</div>
                <div className="stack-card-role">{s.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-void" style={{ position: 'relative', overflow: 'hidden', paddingTop: '100px', paddingBottom: '100px' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="service-cta-box" data-aos="fade-up" data-aos-duration="800">
          <h2 className="service-cta-title">Your data already predicts the future.</h2>
          <p className="service-cta-sub">We just build the model that reads it.</p>
          <div className="service-cta-btns">
            <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-lg">Book a meeting →</a>
            <Link href="/contact" className="gt-btn gt-btn-secondary gt-btn-lg">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
