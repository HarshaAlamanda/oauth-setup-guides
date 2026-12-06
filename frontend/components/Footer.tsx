import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup" aria-label="APM Integration home">
            <span className="brand-mark"><Logo className="h-[19px] w-[19px]" /></span>
            <span className="brand-name">APM <span>Integration</span></span>
          </Link>
          <p>Evidence-led OAuth research for teams building dependable integrations.</p>
        </div>
        <div className="footer-column">
          <h2>Product</h2>
          <Link href="/#library">Guide library</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/generate">Research any app</Link>
        </div>
        <div className="footer-column">
          <h2>Resources</h2>
          <Link href="/methodology#evidence">Evidence standards</Link>
          <Link href="/methodology#limits">Research limits</Link>
          <a href="https://docs.composio.dev" target="_blank" rel="noopener noreferrer">Composio documentation <ArrowUpRight size={13} /></a>
        </div>
        <div className="footer-column">
          <h2>Connect</h2>
          <a href="https://github.com/vasusadariya/apm-integration-composio" target="_blank" rel="noopener noreferrer">GitHub repository <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} APM Integration</span>
        <span>Research is a starting point. Verify critical details with the provider.</span>
      </div>
    </footer>
  );
}
