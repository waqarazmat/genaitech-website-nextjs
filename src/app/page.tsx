'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const words = ['workflows', 'results', 'pipelines', 'operations', 'revenue'];

function RotatingWord() {
  const [idx, setIdx] = useState(0);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx(i => (i + 1) % words.length);
      setKey(k => k + 1);
    }, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ visibility: 'hidden', whiteSpace: 'nowrap' }}>operations</span>
      <span className="gt-hero-word" key={key} style={{ position: 'absolute', left: 0, top: 0, width: '100%' }}>{words[idx]}</span>
      <span className="gt-hero-word-underline"></span>
    </span>
  );
}

function LottieHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let instance: { destroy?: () => void } | null = null;
    import('https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web/+esm' as string).then(({ DotLottie }) => {
      if (!canvasRef.current) return;
      instance = new DotLottie({
        autoplay: true,
        loop: true,
        canvas: canvasRef.current,
        src: 'https://lottie.host/56833cc1-b40c-4116-85c4-7ab4a06717bc/zFrvGoxw8g.lottie',
      });
    }).catch(() => {});
    return () => { instance?.destroy?.(); };
  }, []);
  return (
    <div className="canvasCont">
      <canvas ref={canvasRef} id="canvas"></canvas>
      <div className="gradientOver"></div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="gt-hero" id="gt-hero">
        <div className="gt-grid-motif"></div>
        <div className="gt-hero-scanlines"></div>
        <LottieHero />
        <div className="gt-hero-inner">
          <div>
            <div className="gt-hero-pill" data-aos="fade-right" data-aos-duration="800">
              <span className="gt-pill-dot"></span>
              <span className="gt-overline">Q3 · 2 slots left</span>
            </div>
            <h1 className="gt-hero-h1" data-aos="fade-right" data-aos-delay="100" data-aos-duration="900">
              <span className="gt-hero-h1-top">AI that runs</span><br />
              your <RotatingWord />.
            </h1>
            <p className="gt-hero-para" data-aos="fade-right" data-aos-delay="200" data-aos-duration="900">
              Chatbots · Automation · ML · Agents. Production-grade, from day one.
            </p>
            <div className="gt-hero-cta" data-aos="fade-right" data-aos-delay="300" data-aos-duration="900">
              <a href="#gt-contact" className="gt-btn gt-btn-primary gt-btn-md">Book a meeting →</a>
              <Link href="/chatbot" className="gt-hero-text-link">See what we ship ↗</Link>
            </div>
          </div>

          <div className="gt-orbit-wrap" data-aos="fade-left" data-aos-delay="400" data-aos-duration="1000">
            <div className="gt-orbit-mountain"></div>
            <div className="gt-orbit-mountain-veil"></div>
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <clipPath id="amber-reveal" clipPathUnits="userSpaceOnUse">
                  <circle cx="200" cy="200" r="0">
                    <animate attributeName="r" values="0;60;60;0" keyTimes="0;0.45;0.75;1" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0 0 1 1; 0.4 0 0.6 1" />
                  </circle>
                </clipPath>
                <radialGradient id="amber-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D4943A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#D4943A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
              <circle cx="200" cy="200" r="90" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <g className="gt-orbit-ring-1"><ellipse cx="200" cy="200" rx="170" ry="70" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2 6" /></g>
              <g className="gt-orbit-ring-2"><ellipse cx="200" cy="200" rx="70" ry="170" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="2 6" /></g>
              <circle cx="200" cy="200" r="48" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" className="gt-orbit-pulse" />
              <circle cx="200" cy="200" r="60" fill="url(#amber-core)" />
              <g transform="translate(200,200) scale(3.6) translate(-16,-16)">
                <path d="M16 4 L26 9 L26 16" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M16 28 L6 23 L6 9 L16 4" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M16 16 L26 16" stroke="#D4943A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <circle cx="16" cy="16" r="2.2" fill="#D4943A" />
                <circle cx="26" cy="16" r="1.2" fill="#D4943A" />
              </g>
              <g transform="translate(200,200) scale(3.6) translate(-16,-16)" clipPath="url(#amber-reveal)">
                <path d="M16 4 L26 9 L26 16" stroke="#D4943A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M16 28 L6 23 L6 9 L16 4" stroke="#D4943A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <circle cx="16" cy="16" r="2.2" fill="#D4943A" />
                <circle cx="26" cy="16" r="1.2" fill="#D4943A" />
              </g>
              <g className="gt-orbit-dot-1">
                <circle cx="370" cy="200" r="3" fill="#D4943A" opacity="0.9" />
                <circle cx="30" cy="200" r="2" fill="rgba(255,255,255,0.4)" />
              </g>
              <g className="gt-orbit-dot-2">
                <circle cx="200" cy="30" r="2" fill="rgba(255,255,255,0.4)" />
                <circle cx="200" cy="370" r="2.5" fill="rgba(255,255,255,0.6)" />
              </g>
            </svg>
            <div className="gt-chip" style={{ top: '8%', right: '-4%' }}>
              <div className="gt-chip-title"><span style={{ color: 'var(--gt-cyan)' }}>●</span> AGENT · IDLE</div>
              <div className="gt-chip-sub">ready · 0 queue</div>
            </div>
            <div className="gt-chip" style={{ bottom: '24%', left: '-8%' }}>
              <div className="gt-chip-title"><span style={{ color: 'var(--gt-lime)' }}>●</span> DEPLOY OK</div>
              <div className="gt-chip-sub">build 2c4f · 1.8s</div>
            </div>
            <div className="gt-chip" style={{ bottom: '18%', right: '4%' }}>
              <div className="gt-chip-title"><span style={{ color: 'var(--gt-magenta)' }}>▲</span> +38% THROUGHPUT</div>
              <div className="gt-chip-sub">vs baseline · week 4</div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="gt-manifesto" id="gt-manifesto">
        <div className="gt-manifesto-inner">
          <div className="gt-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag">
              <span className="gt-section-tag-line"></span>
              <span className="gt-overline">/ 01 — MANIFESTO</span>
            </div>
            <h2 className="gt-section-title">Four rules we <span style={{ color: '#FFFFFF' }}>don&apos;t</span> break.</h2>
            <p className="gt-section-sub">After 38 deploys, a handful of principles have proven non-negotiable.</p>
          </div>
          <div>
            {[
              { num: '/ 01', title: 'We ship production systems.', desc: 'Not demos. Not decks. Real code running against real data.' },
              { num: '/ 02', title: 'Outcomes first, models second.', desc: 'We pick the smallest model that moves a number. GPT-4 if needed, scikit if enough.' },
              { num: '/ 03', title: 'You own the keys.', desc: 'Every weight, every weight-file, every integration. Vendor lock is a failure mode.' },
              { num: '/ 04', title: 'Observable by default.', desc: "If you can't trace it, you can't trust it. Every call, token, and cost is logged." },
            ].map((r, i) => (
              <div key={r.num} className="gt-manifesto-row" data-aos="fade-up" data-aos-delay={String(i * 60)} data-aos-duration="600">
                <span className="gt-manifesto-num">{r.num}</span>
                <h3 className="gt-manifesto-title">{r.title}</h3>
                <p className="gt-manifesto-desc">{r.desc}</p>
                <span className="gt-manifesto-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="gt-services" id="gt-services">
        <div className="gt-services-inner">
          <div className="gt-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag">
              <span className="gt-section-tag-line"></span>
              <span className="gt-overline">/ 02 — SERVICES</span>
            </div>
            <h2 className="gt-section-title">Four systems we design,<br />ship, and operate.</h2>
            <p className="gt-section-sub">Pick one. Or layer them — agents calling ML models through automation flows is a common stack.</p>
          </div>
          <div className="gt-services-grid">
            {[
              { href: '/chatbot', num: '/ 01 — CHATBOT', metric: '● 92% auto-resolve', title: 'Chatbot development', desc: 'Embeddable chat widgets grounded in your docs, wired to your CRM, in 47 languages.', chips: ['RAG', 'OpenAI', 'ElevenLabs', 'Voice'] },
              { href: '/automation', num: '/ 02 — AUTOMATION', metric: '● 20h/wk saved', title: 'Workflow automation', desc: 'Replace manual hand-offs with n8n pipelines that run 24/7 across your stack.', chips: ['n8n', 'Webhooks', 'Gmail', 'Notion'] },
              { href: '/machine-learning', num: '/ 03 — MACHINE LEARNING', metric: '● 99.7% precision', title: 'Machine learning', desc: 'Sentiment, anomaly, forecast, and custom models — trained on your data, on your infra.', chips: ['scikit', 'TensorFlow', 'Forecast'] },
              { href: '/agents', num: '/ 04 — AGENTS', metric: '● 0 escalations', title: 'Autonomous agents', desc: 'Goal-driven agents that plan, call tools, and hand off to humans when it matters.', chips: ['Plan', 'Tools', 'Memory', 'Hand-off'] },
            ].map((card, i) => (
              <Link key={card.href} href={card.href} className="gt-service-card" data-aos="fade-up" data-aos-delay={String(i * 60)} data-aos-duration="600">
                <div className="gt-service-top-line"></div>
                <div className="gt-service-glow"></div>
                <div className="gt-service-header">
                  <span className="gt-overline">{card.num}</span>
                  <span className="gt-service-metric">{card.metric}</span>
                </div>
                <div className="gt-service-body">
                  <h3 className="gt-service-title">{card.title}</h3>
                  <p className="gt-service-desc">{card.desc}</p>
                </div>
                <div className="gt-service-footer">
                  <div className="gt-service-chips">{card.chips.map(c => <span key={c} className="gt-chip-tag">{c}</span>)}</div>
                  <span className="gt-service-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="gt-process" id="gt-process">
        <div className="gt-grid-motif" style={{ opacity: 0.22 }}></div>
        <div className="gt-process-inner">
          <div className="gt-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag">
              <span className="gt-section-tag-line"></span>
              <span className="gt-overline">/ 03 — PROCESS</span>
            </div>
            <h2 className="gt-section-title">From first call to first deploy, in 14 days.</h2>
            <p className="gt-section-sub">No quarterly planning theatre. Just a tight loop — scope → ship → iterate.</p>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="gt-process-track"><div className="gt-process-track-fill"></div></div>
            <div className="gt-process-grid">
              {[
                { day: 'DAY 0', title: 'Discovery call', body: 'One 45min call. We map your biggest leak — not every idea.' },
                { day: 'DAY 3', title: 'Scope & contract', body: 'Fixed-price SOW. Milestones, KPIs, kill-switches. All defined.' },
                { day: 'DAY 7', title: 'First prototype', body: 'Running against your data. You click. You critique. We iterate.' },
                { day: 'DAY 14', title: 'Production deploy', body: 'Live on your infra. Monitoring on. Runbook in your repo.' },
                { day: 'DAY 30', title: 'First review', body: "KPI report. What moved, what didn't. Next bets defined." },
              ].map((step, i) => (
                <div key={step.day} className="gt-process-step" data-aos="fade-up" data-aos-delay={String(i * 60)} data-aos-duration="600">
                  <div className="gt-process-step-top">
                    <span className="gt-overline" style={{ color: 'var(--fg-3)' }}>{step.day}</span>
                    <div className="gt-process-dot-wrap"><div className="gt-process-dot-inner"></div></div>
                  </div>
                  <div className="gt-process-card">
                    <h4 className="gt-process-card-title">{step.title}</h4>
                    <p className="gt-process-card-body">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="gt-cases" id="gt-cases">
        <div className="gt-cases-inner">
          <div className="gt-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag">
              <span className="gt-section-tag-line"></span>
              <span className="gt-overline">/ 04 — CASE STUDIES</span>
            </div>
            <h2 className="gt-section-title">Numbers from production,<br />not pitch decks.</h2>
            <p className="gt-section-sub">Three real deploys. Same pattern: one leak, one model, measurable delta.</p>
          </div>
          <div className="gt-cases-grid">
            {[
              { sector: 'Logistics · BE', client: 'NORTHBOUND LOGISTICS', desc: 'Agent reconciles bank statements against 40k+ ledger entries every morning.', metrics: [{ num: '-94%', label: 'manual reconciliation', color: '#FFFFFF' }, { num: '€280k', label: 'annual savings', color: '#FFFFFF' }], country: 'BE' },
              { sector: 'E-commerce · NL', client: 'ORION RETAIL', desc: 'RAG chatbot trained on product catalog + help docs + order history.', metrics: [{ num: '92%', label: 'tickets auto-resolved', color: 'var(--gt-lime)' }, { num: '0.8s', label: 'median reply', color: 'var(--gt-lime)' }], country: 'NL' },
              { sector: 'Agriculture · FR', client: 'MERIDIAN AG', desc: 'Custom TensorFlow model predicts crop yield per-field from weather + soil data.', metrics: [{ num: '+38%', label: 'yield forecast accuracy', color: 'var(--gt-magenta)' }, { num: '14 days', label: 'data to deploy', color: 'var(--gt-magenta)' }], country: 'FR' },
            ].map((c, i) => (
              <div key={c.client} className="gt-case-card" data-aos="fade-up" data-aos-delay={String(i * 80)} data-aos-duration="600">
                <div className="gt-case-top-line"></div>
                <span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>{c.sector}</span>
                <h4 className="gt-case-client">{c.client}</h4>
                <p className="gt-case-desc">{c.desc}</p>
                <div className="gt-case-metrics">
                  {c.metrics.map(m => (
                    <div key={m.label}>
                      <div className="gt-case-metric-num" style={{ color: m.color }}>{m.num}</div>
                      <div className="gt-case-metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>
                <div className="gt-case-footer">
                  <span className="gt-case-read">READ CASE →</span>
                  <span className="gt-case-country">{c.country}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gt-home-cta" id="gt-contact">
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="gt-home-cta-inner" data-aos="fade-up" data-aos-duration="800">
          <span className="gt-overline">/ 05 — BOOK</span>
          <h2 className="gt-home-cta-h2">
            One call.<br />
            <span className="gt-gradient-text">One leak.</span> One deploy.
          </h2>
          <p className="gt-home-cta-sub">Book a 30-minute strategy call. We&apos;ll map your first AI deployment — free, no deck.</p>
          <div className="gt-home-cta-btns">
            <a href="https://calendly.com/waqarazmatsumeenzai/30min?hide_event_type_details=1&hide_gdpr_banner=1" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-lg">Book a meeting →</a>
            <a href="mailto:waqarazmat@genaitech.be" className="gt-btn gt-btn-secondary gt-btn-lg">Send a message</a>
          </div>
        </div>
      </section>
    </>
  );
}
