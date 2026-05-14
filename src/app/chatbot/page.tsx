'use client';
import { useEffect } from 'react';
import Link from 'next/link';

function ChatDemo() {
  useEffect(() => {
    const body = document.getElementById('chat-body') as HTMLElement;
    const typing = document.getElementById('chat-typing') as HTMLElement;
    if (!body || !typing) return;
    const convo = [
      { role: 'user', text: 'Do you ship to Belgium? Return policy?' },
      { role: 'bot', text: 'Yes — 2-4 business days via DHL (€6.95, free over €75). Returns: 30 days, prepaid label.' },
      { role: 'suggest', text: 'Want me to pull a size chart for the product you were viewing?' },
      { role: 'user', text: 'Yes please' },
      { role: 'bot', text: "Here's the size chart — M or L will fit your last order.", src: 'product/tee.md' },
    ];
    let n = 0;
    function showNext() {
      if (n >= convo.length) return;
      const m = convo[n];
      typing.style.display = 'none';
      const el = document.createElement('div');
      el.className = 'chat-msg chat-msg-' + (m.role === 'suggest' ? 'suggest' : m.role === 'user' ? 'user' : 'bot');
      el.textContent = m.text;
      if ('src' in m && m.src) {
        const src = document.createElement('div');
        src.className = 'chat-msg-source';
        src.textContent = '▸ SOURCE · ' + m.src;
        el.appendChild(src);
      }
      body.insertBefore(el, typing);
      n++;
      if (n < convo.length) {
        typing.style.display = 'flex';
        body.scrollTop = body.scrollHeight;
        setTimeout(showNext, 1000);
      }
    }
    const t = setTimeout(showNext, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="chat-demo">
      <div className="chat-demo-header">
        <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
          <path d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z" stroke="var(--gt-cyan)" strokeWidth="1.6" fill="none" />
          <circle cx="20" cy="20" r="3" fill="var(--gt-cyan)" />
        </svg>
        <div style={{ flex: 1 }}>
          <div className="chat-demo-name">Orion Assistant</div>
          <div className="chat-demo-status">● ONLINE · ~1s reply</div>
        </div>
        <span className="chat-demo-badge">GPT-4 · RAG</span>
      </div>
      <div className="chat-demo-body" id="chat-body">
        <div className="chat-typing" id="chat-typing" style={{ display: 'none' }}>
          <span className="chat-typing-dot" style={{ animation: 'blink 1.2s 0s infinite' }}></span>
          <span className="chat-typing-dot" style={{ animation: 'blink 1.2s 0.2s infinite' }}></span>
          <span className="chat-typing-dot" style={{ animation: 'blink 1.2s 0.4s infinite' }}></span>
        </div>
      </div>
    </div>
  );
}

export default function ChatbotPage() {
  return (
    <>
      <section className="page-hero" style={{ background: 'radial-gradient(800px 500px at 85% 20%, rgba(255,255,255,0.07), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(255,255,255,0.06), transparent 60%), var(--gt-canvas)' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="page-hero-inner">
          <div>
            <span className="gt-overline">/ 02 — CHATBOT DEVELOPMENT</span>
            <h1 className="page-hero-h1">Conversations<br /><span className="gt-gradient-text">that close</span> deals.</h1>
            <p className="page-hero-para">Embeddable chat widgets grounded in your docs. Cite every answer. Hand off to humans when it matters. 47 languages out of the box.</p>
            <div className="page-hero-cta">
              <Link href="/contact" className="gt-btn gt-btn-primary gt-btn-lg">Try a demo →</Link>
              <Link href="/contact" className="gt-btn gt-btn-secondary gt-btn-lg">Drop in your site</Link>
            </div>
            <div className="page-hero-stats">
              <div><div className="page-stat-num">47</div><div className="page-stat-label">LANGUAGES</div></div>
              <div><div className="page-stat-num">0.8s</div><div className="page-stat-label">AVG REPLY</div></div>
              <div><div className="page-stat-num">92%</div><div className="page-stat-label">AUTO-RESOLVE</div></div>
            </div>
          </div>
          <ChatDemo />
        </div>
      </section>

      <section className="page-section page-section-dark">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 01 — WHAT YOU GET</span></div>
            <h2 className="page-section-title">A widget that <em style={{ fontStyle: 'normal', color: '#FFFFFF' }}>ships</em>,<br />not a blank prompt.</h2>
          </div>
          <div className="grid-3col" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {[
              { icon: '◎', title: 'Ground-truth RAG', body: 'Every answer cites a source from your docs. Refuses outside knowledge.' },
              { icon: '◆', title: 'Personalized context', body: 'Knows the user — past orders, ticket history, preferences.' },
              { icon: '●', title: '24/7 availability', body: 'Never-offline. Lower cost per ticket, instant resolution.' },
              { icon: '◈', title: 'Voice + text', body: 'ElevenLabs voice agents or embedded text widget. Same brain.' },
              { icon: '▲', title: 'Human hand-off', body: 'Escalate with full context. One click into your help desk.' },
              { icon: '⇄', title: 'Full audit trail', body: 'Every message, every retrieved doc, every cost — logged.' },
            ].map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-card-icon">{f.icon}</div>
                <h3 className="feature-card-title">{f.title}</h3>
                <p className="feature-card-body">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 02 — PIPELINE</span></div>
            <h2 className="page-section-title">Every message, same five steps.</h2>
            <p className="page-section-sub">Ingest → Embed → Retrieve → Generate → Verify. Predictable cost, predictable latency.</p>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden' }} data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'var(--grad-heat)' }}></div>
            <div className="rag-grid">
              {[
                { num: '01', key: 'INGEST', val: 'user message', time: '⏱ 10ms' },
                { num: '02', key: 'EMBED', val: 'vectorize · 1536d', time: '⏱ 80ms' },
                { num: '03', key: 'RETRIEVE', val: 'top 8 chunks', time: '⏱ 40ms' },
                { num: '04', key: 'GENERATE', val: 'GPT-4 · grounded', time: '⏱ 600ms' },
                { num: '05', key: 'VERIFY', val: 'cite or refuse', time: '⏱ 50ms' },
              ].map((s, i, arr) => (
                <>
                  <div key={s.num} className="rag-step">
                    <div className="rag-step-num">{s.num}</div>
                    <div className="rag-step-key">{s.key}</div>
                    <div className="rag-step-val">{s.val}</div>
                    <div className="rag-step-time">{s.time}</div>
                  </div>
                  {i < arr.length - 1 && <div key={`arrow-${i}`} className="rag-arrow">→</div>}
                </>
              ))}
              <div className="rag-arrow">→</div>
              <div className="rag-result">
                <div className="rag-step-num" style={{ color: 'var(--gt-lime)' }}>↵ REPLY</div>
                <div className="rag-step-val" style={{ marginTop: '8px' }}>~0.8s total</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-void">
        <div className="page-section-inner">
          <div className="page-section-header" data-aos="fade-up" data-aos-duration="700">
            <div className="gt-section-header-tag"><span className="gt-section-tag-line"></span><span className="gt-overline">/ 03 — LANGUAGES</span></div>
            <h2 className="page-section-title">47 languages. Zero translation hand-off.</h2>
            <p className="page-section-sub">The model speaks them natively. Your customer writes in Tagalog, it replies in Tagalog.</p>
          </div>
          <div className="lang-grid" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            {['English','Dutch','French','German','Spanish','Italian','Portuguese','Polish','Swedish','Norwegian','Danish','Finnish','Russian','Ukrainian','Czech','Hungarian','Romanian','Greek','Turkish','Arabic','Hebrew','Persian','Hindi','Bengali','Urdu','Tamil','Thai','Vietnamese','Indonesian','Malay','Tagalog','Japanese','Korean','中文','Mandarin','Cantonese','Swahili','Zulu','Afrikaans','Amharic','Yoruba','Icelandic','Latvian','Lithuanian','Estonian','Croatian','Slovak'].map(lang => (
              <div key={lang} className="lang-cell"><span>{lang}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-void" style={{ position: 'relative', overflow: 'hidden', paddingTop: '100px', paddingBottom: '100px' }}>
        <div className="gt-grid-motif" style={{ opacity: 0.3 }}></div>
        <div className="service-cta-box" data-aos="fade-up" data-aos-duration="800">
          <h2 className="service-cta-title">Drop it in. Point it at your docs. Go live.</h2>
          <p className="service-cta-sub">Your bot, on brand, grounded in truth. Typical setup in one week.</p>
          <div className="service-cta-btns">
            <a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener" className="gt-btn gt-btn-primary gt-btn-lg">Book a meeting →</a>
            <Link href="/contact" className="gt-btn gt-btn-secondary gt-btn-lg">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
