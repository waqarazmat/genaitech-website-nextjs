import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="gt-footer">
      <div className="gt-footer-grid-bg"></div>
      <div className="gt-footer-inner">
        <div className="gt-footer-cols">
          <div className="gt-footer-brand">
            <Link href="/" className="gt-logo">
              <Image src="/assets/logo.svg" width={26} height={26} alt="GenAITech" style={{ display: 'block' }} />
              <span className="gt-logo-text">GenAITech</span>
            </Link>
            <p>A boutique AI studio from Hasselt — shipping automation, chatbots, and machine learning for teams that want measurable outcomes.</p>
            <div className="gt-footer-available">
              <span className="gt-mono" style={{ fontSize: '11px', color: 'var(--gt-lime)' }}>● AVAILABLE Q3 2026</span>
            </div>
          </div>
          <div>
            <div className="gt-overline gt-footer-col-title">PRODUCT</div>
            <ul className="gt-footer-col-links">
              <li><Link href="/chatbot">Chatbot</Link></li>
              <li><Link href="/automation">Automation</Link></li>
              <li><Link href="/machine-learning">Machine Learning</Link></li>
              <li><Link href="/agents">Agents</Link></li>
            </ul>
          </div>
          <div>
            <div className="gt-overline gt-footer-col-title">COMPANY</div>
            <ul className="gt-footer-col-links">
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="https://calendly.com/waqarazmatsumeenzai/30min" target="_blank" rel="noopener">Book a meeting</a></li>
            </ul>
          </div>
          <div>
            <div className="gt-overline gt-footer-col-title">RESOURCES</div>
            <ul className="gt-footer-col-links">
              <li><Link href="/insights">Case studies</Link></li>
              <li><a href="#">Docs</a></li>
              <li><a href="#">Changelog</a></li>
            </ul>
          </div>
          <div>
            <div className="gt-overline gt-footer-col-title">LEGAL</div>
            <ul className="gt-footer-col-links">
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Imprint</a></li>
            </ul>
          </div>
        </div>
        <div className="gt-footer-bottom">
          <span className="gt-footer-copy">© 2026 GENAITECH · HASSELT, BE · waqarazmat@genaitech.be</span>
          <div className="gt-footer-status">
            <span>STATUS <span style={{ color: 'var(--gt-lime)' }}>● OPERATIONAL</span></span>
            <span>LATENCY <span style={{ color: '#FFFFFF' }}>42ms</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
