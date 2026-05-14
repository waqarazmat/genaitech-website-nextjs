'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [successId] = useState(() => '▸ ID · MSG_' + Math.random().toString(36).substr(2, 6).toUpperCase() + ' · logged at ' + new Date().toISOString().slice(0, 19));

  const chips = ['Automation', 'Chatbot', 'ML', 'Agents', 'Not sure yet'];
  const [activeChips, setActiveChips] = useState<string[]>([]);

  function toggleChip(chip: string) {
    setActiveChips(prev => prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section style={{ position: 'relative', padding: '80px 32px 120px', overflow: 'hidden', minHeight: '80vh', background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
      <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
      <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto' }} className="contact-grid">
        <div data-aos="fade-right" data-aos-duration="700">
          <span className="gt-overline">/ CONTACT</span>
          <h1 className="page-hero-h1" style={{ marginTop: '16px', marginBottom: '24px' }}>Send us<br /><span style={{ color: '#FFFFFF' }}>a signal.</span></h1>
          <p style={{ fontSize: '18px', lineHeight: 1.55, color: 'var(--fg-2)', maxWidth: '440px', marginBottom: '48px' }}>Fastest way: book a 30-min call. Or send details below and we&apos;ll reply within one business day.</p>
          <div className="contact-info-row">
            {[
              { label: 'EMAIL', val: <a href="mailto:waqarazmat@genaitech.be" style={{ color: 'var(--fg-1)', textDecoration: 'none' }}>waqarazmat@genaitech.be</a> },
              { label: 'LOCATION', val: 'Hasselt, Belgium · UTC+1' },
              { label: 'LINKEDIN', val: '/company/genaitech' },
              { label: 'RESPONSE SLA', val: '< 4 business hours' },
            ].map(row => (
              <div key={row.label} className="contact-info-cell">
                <span className="gt-overline">{row.label}</span>
                <span className="contact-info-val">{row.val}</span>
              </div>
            ))}
          </div>
          <div className="contact-avail-box">
            <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: 'var(--gt-lime)', boxShadow: '0 0 10px var(--gt-lime)', flexShrink: 0 }}></span>
            <div>
              <div className="gt-mono" style={{ fontSize: '13px', color: 'var(--gt-lime)', letterSpacing: '0.08em', fontWeight: 600 }}>BOOKING Q3 · 2 SLOTS LEFT</div>
              <div className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)', marginTop: '4px' }}>Next availability · 2026-05-14</div>
            </div>
          </div>
          <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener"
            style={{ marginTop: '24px', padding: '20px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--gt-cyan)', color: 'var(--gt-void)', borderRadius: '2px', fontFamily: 'var(--ff-display)', fontWeight: 600, fontSize: '14px', letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', boxShadow: 'var(--glow-cyan-sm)', transition: 'box-shadow 220ms' }}>
            <span>Book a 30-minute call instead</span>
            <span>→</span>
          </a>
        </div>

        <div data-aos="fade-left" data-aos-duration="700">
          {!submitted ? (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-header">
                <span className="gt-overline">▸ NEW_MESSAGE.SH</span>
                <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>● READY</span>
              </div>
              <div className="form-fields-2">
                <div className="form-field"><span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>NAME</span><input type="text" placeholder="Jane Doe" required /></div>
                <div className="form-field"><span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>COMPANY</span><input type="text" placeholder="Acme Inc." /></div>
                <div className="form-field"><span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>EMAIL</span><input type="email" placeholder="jane@acme.com" required /></div>
                <div className="form-field"><span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>ROLE</span><input type="text" placeholder="Head of Ops" /></div>
              </div>
              <div style={{ marginTop: '16px' }}>
                <span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>INTEREST</span>
                <div className="interest-chips">
                  {chips.map(chip => (
                    <button key={chip} type="button" className={`interest-chip${activeChips.includes(chip) ? ' on' : ''}`} onClick={() => toggleChip(chip)}>
                      {activeChips.includes(chip) ? `✓ ${chip}` : chip}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-field" style={{ marginTop: '20px' }}>
                <span className="gt-overline" style={{ color: 'var(--fg-muted)' }}>MESSAGE</span>
                <textarea rows={6} placeholder="Tell us about the leak you're trying to plug..."></textarea>
              </div>
              <div className="form-footer">
                <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)' }}>▸ ENCRYPTED · TLS 1.3</span>
                <button type="submit" className="gt-btn gt-btn-primary gt-btn-lg">Send message →</button>
              </div>
            </form>
          ) : (
            <div className="form-success">
              <div style={{ fontSize: '48px', color: 'var(--gt-lime)', marginBottom: '16px' }}>✓</div>
              <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '28px', fontWeight: 500, color: 'var(--fg-1)', margin: '0 0 12px' }}>Message received.</h3>
              <p style={{ fontSize: '14px', color: 'var(--fg-3)', margin: 0 }}>We&apos;ll reply within 4 business hours.</p>
              <div className="gt-mono" style={{ fontSize: '11px', color: 'var(--fg-muted)', marginTop: '24px' }}>{successId}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
