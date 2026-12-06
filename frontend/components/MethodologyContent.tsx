'use client';

import { useEffect, useState } from 'react';
import { BookOpenCheck, Check, Clipboard, Clock3, FileCheck2, Radar, ShieldCheck, ShieldQuestion, Sparkles } from 'lucide-react';

const TOC = [
  { id: 'evidence', label: 'Evidence labels' },
  { id: 'curated-library', label: 'Curated library' },
  { id: 'live-research', label: 'Live research' },
  { id: 'agent-boundary', label: 'Human boundary' },
  { id: 'sample', label: 'Verification sample' },
  { id: 'limits', label: 'Known limits' },
];

function EcosystemDiagram() {
  return (
    <div className="ecosystem-art" role="img" aria-label="Research workflow: official sources and endpoint probes feed into an evidence-checked integration guide">
      <svg viewBox="0 0 430 240" width="100%" height="100%" aria-hidden="true" className="method-svg">
        <defs>
          <linearGradient id="flow" x1="0" x2="1"><stop stopColor="#d9e1ec"/><stop offset="1" stopColor="#aebdd3"/></linearGradient>
          <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#26364a" floodOpacity=".08"/></filter>
        </defs>
        <path d="M95 81 C143 81 147 120 184 120 M95 160 C143 160 147 120 184 120 M246 120 C285 120 288 81 333 81 M246 120 C285 120 288 160 333 160" fill="none" stroke="url(#flow)" strokeWidth="1.5" strokeDasharray="4 5"/>
        <g filter="url(#softShadow)">
          <rect x="25" y="55" width="91" height="52" rx="14" fill="#fff" stroke="#e5e9ef"/><rect x="25" y="134" width="91" height="52" rx="14" fill="#fff" stroke="#e5e9ef"/>
          <rect x="174" y="89" width="82" height="62" rx="18" fill="#fff" stroke="#dce3ec"/><rect x="314" y="55" width="91" height="52" rx="14" fill="#fff" stroke="#e5e9ef"/><rect x="314" y="134" width="91" height="52" rx="14" fill="#fff" stroke="#e5e9ef"/>
        </g>
        <circle cx="70" cy="72" r="4" fill="#8c9aac"/><circle cx="70" cy="151" r="4" fill="#8c9aac"/>
        <circle cx="215" cy="119" r="13" fill="#f5f8fc" stroke="#cfd9e6"/><path d="m210 119 4 4 7-8" fill="none" stroke="#42659b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="359" cy="72" r="4" fill="#8c9aac"/><circle cx="359" cy="151" r="4" fill="#8c9aac"/>
        <text x="70" y="91" textAnchor="middle" fill="#565d66" fontSize="10" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif">Official docs</text>
        <text x="70" y="170" textAnchor="middle" fill="#565d66" fontSize="10" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif">Live probes</text>
        <text x="215" y="176" textAnchor="middle" fill="#858b94" fontSize="9" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif">evidence check</text>
        <text x="359" y="91" textAnchor="middle" fill="#565d66" fontSize="10" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif">Guide schema</text>
        <text x="359" y="170" textAnchor="middle" fill="#565d66" fontSize="10" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif">Human review</text>
        <text x="215" y="219" textAnchor="middle" fill="#a0a5ac" fontSize="9" fontFamily="SF Pro Text, -apple-system, BlinkMacSystemFont, sans-serif" letterSpacing="1.4">TRACEABLE BY DESIGN</text>
      </svg>
      <span className="diagram-caption"><span className="diagram-pulse"/> Evidence before confidence</span>
    </div>
  );
}

function CopySample() {
  const [copied, setCopied] = useState(false);
  const sample = '{\n  "authorization_url": "https://provider.example/oauth/authorize",\n  "token_url": "https://provider.example/oauth/token"\n}';
  const copy = async () => {
    try { await navigator.clipboard.writeText(sample); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { /* Clipboard may be unavailable in an embedded preview. */ }
  };
  return (
    <div className="method-code">
      <div className="method-code-top"><span>Illustrative probe payload</span><button type="button" onClick={copy} aria-label="Copy illustrative probe payload">{copied ? <Check size={14}/> : <Clipboard size={14}/>} {copied ? 'Copied' : 'Copy'}</button></div>
      <pre><code>{sample}</code></pre>
      <p>Example shape only. A probe requires a real provider endpoint; placeholder domains are not sent.</p>
    </div>
  );
}

export default function MethodologyPage() {
  const [active, setActive] = useState(TOC[0].id);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    document.title = 'Research methodology, APM Integration';
    const sections = TOC.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-18% 0px -68% 0px' });
    sections.forEach((section) => observer.observe(section));
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, Math.max(0, (window.scrollY / height) * 100)) : 0);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <div className="method-page">
      <div className="method-progress" style={{ '--progress': `${progress}%` } as React.CSSProperties} aria-hidden="true" />
      <header className="method-hero">
        <div className="method-hero-inner">
          <div>
            <div className="method-kicker">Research protocol <span className="kicker-dot"/></div>
            <h1>Confidence is earned.<br/><em>Not assumed.</em></h1>
            <p className="method-lede">How each guide is researched, what we actually tested, and how much to trust each label. A claim is verified only when a person or agent read it on an official page or observed it in a probe.</p>
            <div className="method-meta">
              <span className="meta-pill"><BookOpenCheck size={13}/> Official sources, read directly</span>
              <span className="meta-pill"><Radar size={13}/> Credential-free probes</span>
              <span className="meta-pill"><Clock3 size={13}/> Research state: 05 Dec 2026</span>
            </div>
          </div>
          <EcosystemDiagram/>
        </div>
      </header>

      <div className="method-content">
        <aside className="method-toc" aria-label="On this page"><p>On this page</p>{TOC.map((item) => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}</aside>
        <article className="method-article">
          <section className="method-section" id="evidence">
            <span className="section-index">01, Reading the labels</span><h2>Evidence labels</h2>
            <p>Labels describe the evidence behind a claim not how plausible it sounds. The guide keeps uncertainty visible instead of smoothing it away.</p>
            <div className="evidence-grid">
              <div className="evidence-card"><span><ShieldCheck size={13}/> Strong evidence</span><strong>Verified</strong><p>Directly supported by an official source read during research, or by a credential-free probe we ran.</p></div>
              <div className="evidence-card"><span><FileCheck2 size={13}/> Qualified evidence</span><strong>Partial</strong><p>Supported by indirect, incomplete or older evidence: an inference, a search snippet, or a source that states something weaker.</p></div>
              <div className="evidence-card"><span><ShieldQuestion size={13}/> No confirmation</span><strong>Unverified</strong><p>We could not confirm the claim. It is shown so you know to check it yourself.</p></div>
              <div className="evidence-card"><span><Clock3 size={13}/> Reasoned range</span><strong>Estimate</strong><p>A reasoned estimate, such as hands-on or calendar time. Never a provider guarantee; each guide explains its basis.</p></div>
            </div>
            <div className="method-note"><p><strong>Review waits.</strong> A timeline is quoted only when the provider publishes one for example, Google’s verification FAQ or Slack’s Marketplace review guide. Otherwise, the guide says “No published timeline”.</p></div>
          </section>

          <section className="method-section" id="curated-library">
            <span className="section-index">02, Curated library</span><h2>How the library was built</h2>
            <p>Every guide follows the same evidence-first workflow. Research starts with provider material and ends with a separate check against the cited claims.</p>
            <ol className="method-list">
              <li><div><strong>Read primary sources</strong><span>One research agent per provider read official documentation directly HTTP fetches of documentation pages, not summaries and recorded a verbatim quote for each important claim.</span></div></li>
              <li><div><strong>Probe without credentials</strong><span>Credential-free checks fetch cited public links, look for OpenID/OAuth discovery metadata on provider, accounts and login hosts, and test documented authorization/token endpoints with deliberately invalid values. Outcomes are recorded as observed; private URLs are rejected and network blocks remain inconclusive.</span></div></li>
              <li><div><strong>Validate structure and provenance</strong><span>Each guide is validated against the shared Pydantic guide schema. Generated output is normalized to that structure, citations are attached from grounded search results, and claims are not labeled fully verified just because a model wrote them.</span></div></li>
              <li><div><strong>Fact-check independently</strong><span>A second agent, separate from the guide author, reopened the cited sources for high-stakes claims and audited their labels. Corrections are recorded rather than hidden.</span></div></li>
            </ol>
            <div className="method-note"><p><strong>What did not happen:</strong> nothing was submitted to a provider. No accounts were created, terms accepted, apps registered, or reviews requested. Durations use published timelines where available; other ranges are reasoned estimates.</p></div>
          </section>

          <section className="method-section" id="live-research">
            <span className="section-index">03, Live research</span><h2>How live generation works</h2>
            <p>For apps outside the library, the research agent assembles a structured guide from retrieved source material and observable endpoint behavior.</p>
            <ol className="method-list">
              <li><div><strong>Find provider material</strong><span>Gemini with Google Search grounding identifies the provider, developer portal and OAuth documentation, then returns the source URLs used for the guide.</span></div></li>
              <li><div><strong>Probe public endpoints</strong><span>Check cited links, look for OpenID/OAuth discovery metadata on provider, accounts and login hosts, and test any documented OAuth endpoints with deliberately invalid values. Requests to private or loopback addresses are rejected.</span></div></li>
              <li><div><strong>Build a structured guide</strong><span>Gemini output is normalized and validated against the shared Pydantic guide schema. A generated guide cannot be labeled fully verified just because a model produced it.</span></div></li>
              <li><div><strong>Record what checks found</strong><span>Reachability, discovery and endpoint outcomes are attached as automated checks. A failed or inconclusive check is not presented as a successful verification.</span></div></li>
              <li><div><strong>Share and export</strong><span>Guides have a shareable route and can be downloaded as Markdown or JSON.</span></div></li>
              
            </ol>
            <CopySample/>
            <h3>Library and live mode</h3><p>The curated library is available without a model key. Live generation requires <code>GEMINI_API_KEY</code>; without it, the API returns a configuration error rather than presenting a generated result. A normal request can reuse an existing guide-library entry; choosing a fresh run bypasses that shortcut.</p>
          </section>

          <section className="method-section" id="agent-boundary">
            <span className="section-index">04, Human boundary</span><h2>What the agent can and cannot do</h2>
            <p>An agent can research requirements, choose minimal scopes, prepare manifests, CLI commands and API calls that create apps, draft privacy-policy text and review screencast scripts, probe endpoints, and test a flow once credentials exist.</p>
            <div className="boundary-grid">
              <div className="boundary-card"><span className="boundary-label"><Sparkles size={13}/> Agent-assisted</span><p>Research, source collection, setup drafts, scope selection, endpoint checks and preparation of review materials.</p></div>
              <div className="boundary-card"><span className="boundary-label"><ShieldCheck size={13}/> Human-owned</span><p>Sign in, accept developer terms, provide identity or business documents, record and submit reviews, grant tenant admin consent, and store secrets.</p></div>
            </div>
            <p className="method-caution">The agent stops at that boundary. It never asks for or stores provider client secrets.</p>
          </section>

          <section className="method-section" id="sample">
            <span className="section-index">05, Independent audit</span><h2>A snapshot of the evidence</h2>
            <p>The fact-checker assessed 32 high-stakes claims on 5 December 2026. No claim was contradicted. Findings include confirmed claims, label issues, and cases that could not be fully checked.</p>
            <div className="verification-stats">
              <div><b>21</b><span>Confirmed</span></div><div><b>5</b><span>Label issue found</span></div><div><b>3</b><span>Label accepted</span></div><div><b>3</b><span>Partial / unavailable</span></div>
            </div>
            <p>Examples of what the audit changed:</p>
            <ul className="source-list">
              <li><strong>GitHub, absence is not proof.</strong> “No GitHub review” was downgraded from verified to partially verified because the conclusion was inferred from documentation, not stated directly. <a href="https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app" target="_blank" rel="noreferrer">Review the registration docs</a></li>
              <li><strong>Microsoft, fix the citation.</strong> The 90-day refresh-token default was added to the cited refresh-token page; an unconfirmed prerequisite was downgraded. <a href="https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens" target="_blank" rel="noreferrer">Microsoft refresh tokens</a></li>
              <li><strong>Notion, represent source conflicts.</strong> Two claims were downgraded where official sources disagreed or the guide itself described an inference. <a href="https://developers.notion.com/guides/connections-and-tokens/public-integrations/overview" target="_blank" rel="noreferrer">Notion public integrations</a></li>
              <li><strong>Discord, separate corroboration from reachability.</strong> The 100-server cap was corroborated in official GitHub documentation, while an inaccessible help-center page and an inferred limitation remained qualified. <a href="https://github.com/discord/discord-api-docs" target="_blank" rel="noreferrer">Discord API documentation</a></li>
            </ul>
          </section>

          <section className="method-section" id="limits">
            <span className="section-index">06, Scope and caveats</span><h2>Known limits</h2>
            <ul className="limit-list">
              <li>Provider rules change often. Some guides describe changes from 2025 to 2026, including Slack rate limits and Linear token expiry; check each guide’s “last researched” date.</li>
              <li>The research network blocked some hosts (including GitHub and api.notion.com) during probes. Those outcomes are marked inconclusive, not counted as passes.</li>
              <li>Discord docs and help-center material were read from official sources outside the rendered help site, including the discord-api-docs repository and help-center JSON API.</li>
              <li>Review and verification outcomes depend on your app. No guide can promise approval or a date.</li>
            </ul>
            <div className="method-aside"><p><strong>Use this as a decision aid, not a provider guarantee.</strong> Verify critical requirements against current provider documentation and your own account context before launch.</p></div>
          </section>
        </article>
      </div>
    </div>
  );
}
