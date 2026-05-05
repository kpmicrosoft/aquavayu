"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const Chevron = () => (
  <svg className="chevron" viewBox="0 0 10 10" fill="none">
    <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Icon = ({ children }: { children: React.ReactNode }) => (
  <div className="dropdown-icon">{children}</div>
);

export default function Header() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = pathname.startsWith('/mission');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const isActive = (base: string) =>
    base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(base + '/');

  const navClass = ['', isDark ? 'nav-dark' : '', scrolled ? 'scrolled' : ''].filter(Boolean).join(' ');

  return (
    <>
      <nav className={navClass}>
        <div className="nav-top">
          <Link href="/" className="nav-logo">aquavayu<em>net</em></Link>
          <div className="nav-menu">
            <div className={`nav-item${isActive('/product-info') ? ' active' : ''}`}>
              <Link href="/product-info">Product Info <Chevron /></Link>
              <div className="dropdown">
                <Link href="/product-info#aquavayu"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M8 2v12M4 6l4-4 4 4" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" /></svg></Icon><div className="dropdown-text"><span className="label">AquaVayU</span><span className="desc">Product overview</span></div></Link>
                <Link href="/product-info#safety"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M8 1a7 7 0 100 14A7 7 0 008 1z" stroke="var(--water)" strokeWidth="1.2" /><path d="M6 6.5a2 2 0 114 0c0 1.1-.9 1.5-2 2v1" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" /></svg></Icon><div className="dropdown-text"><span className="label">How Will This Keep Me Safe?</span><span className="desc">Protection explained</span></div></Link>
                <Link href="/product-info#space"><Icon><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Space Requirements</span><span className="desc">Pool dimensions &amp; fitting</span></div></Link>
                <Link href="/product-info#equipment"><Icon><svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Equipment Involved</span><span className="desc">Components &amp; hardware</span></div></Link>
                <Link href="/product-info#power"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M4 12V6M8 12V4M12 12V8" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" /></svg></Icon><div className="dropdown-text"><span className="label">Power Requirements</span><span className="desc">Energy &amp; consumption</span></div></Link>
                <div className="dropdown-divider"></div>
                <Link href="/product-info#faq"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M3 4h10M3 8h7M3 12h10" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" /></svg></Icon><div className="dropdown-text"><span className="label">FAQ &mdash; Product</span><span className="desc">Common questions</span></div></Link>
              </div>
            </div>

            <div className={`nav-item${isActive('/sales') ? ' active' : ''}`}>
              <Link href="/sales">Sales <Chevron /></Link>
              <div className="dropdown">
                <Link href="/sales#process"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 12l4-4 3 3 5-7" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg></Icon><div className="dropdown-text"><span className="label">Product &amp; Sale Process</span><span className="desc">How to purchase</span></div></Link>
                <div className="dropdown-divider"></div>
                <Link href="/sales#faq"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M3 4h10M3 8h7M3 12h10" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" /></svg></Icon><div className="dropdown-text"><span className="label">FAQ &mdash; Sales</span><span className="desc">Pricing &amp; purchase</span></div></Link>
              </div>
            </div>

            <div className={`nav-item${isActive('/mission') ? ' active' : ''}`}>
              <Link href="/mission">Core Mission <Chevron /></Link>
              <div className="dropdown">
                <Link href="/mission/purpose"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M8 2l6 12H2z" stroke="var(--water)" strokeWidth="1.2" strokeLinejoin="round" /></svg></Icon><div className="dropdown-text"><span className="label">Purpose</span><span className="desc">Why AquaVayU exists</span></div></Link>
                <Link href="/mission#resources"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 3h12v10H2z" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Resources</span><span className="desc">CDC, NDPA, WHO</span></div></Link>
                <Link href="/mission#prevention"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M4 8a4 4 0 118 0 4 4 0 01-8 0z" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Other Ways to Prevent</span><span className="desc">Why we&rsquo;re different</span></div></Link>
              </div>
            </div>

            <div className={`nav-item${isActive('/customer-service') ? ' active' : ''}`}>
              <Link href="/customer-service">Customer Service <Chevron /></Link>
              <div className="dropdown">
                <Link href="/customer-service#product-service"><Icon><svg viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="12" rx="2" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Product Related</span><span className="desc">Product support</span></div></Link>
                <Link href="/customer-service#schedule"><Icon><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="2" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Schedule Service</span><span className="desc">Book an appointment</span></div></Link>
                <Link href="/customer-service#helpline"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 10c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Helpline</span><span className="desc">Speak with our team</span></div></Link>
              </div>
            </div>

            <div className={`nav-item${isActive('/about') ? ' active' : ''}`}>
              <Link href="/about">About Us <Chevron /></Link>
              <div className="dropdown">
                <Link href="/about#team"><Icon><svg viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5" r="2.5" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Our Team</span><span className="desc">Meet the team</span></div></Link>
                <Link href="/about#purpose"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M8 2l6 12H2z" stroke="var(--water)" strokeWidth="1.2" strokeLinejoin="round" /></svg></Icon><div className="dropdown-text"><span className="label">Why We Started</span><span className="desc">Our story</span></div></Link>
                <Link href="/about#locations"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M8 1C5 1 2 5 2 8.5S5 15 8 15s6-3 6-6.5S11 1 8 1z" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Locations</span><span className="desc">Where we operate</span></div></Link>
              </div>
            </div>

            <div className="nav-cta-wrap">
              <div className={`nav-item${isActive('/contact') ? ' active' : ''}`}>
                <Link href="/contact" className="nav-cta">Contact Us <Chevron /></Link>
                <div className="dropdown">
                  <Link href="/contact#customer-service"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 10c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Customer Service</span><span className="desc">Support inquiries</span></div></Link>
                  <Link href="/contact#sales"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 12l4-4 3 3 5-7" stroke="var(--water)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg></Icon><div className="dropdown-text"><span className="label">Sales</span><span className="desc">Purchase &amp; pricing</span></div></Link>
                  <Link href="/contact#feedback"><Icon><svg viewBox="0 0 16 16" fill="none"><path d="M2 3h12v9H2z" stroke="var(--water)" strokeWidth="1.2" /></svg></Icon><div className="dropdown-text"><span className="label">Feedback</span><span className="desc">Share your experience</span></div></Link>
                </div>
              </div>
            </div>
          </div>
          <button className="nav-hamburger" aria-label="Toggle menu" onClick={() => setMobileOpen(o => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-overlay${mobileOpen ? ' open' : ''}`} onClick={() => setMobileOpen(false)} />
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <div className="mobile-section">
          <div className="mobile-section-title">Product Info</div>
          <Link href="/product-info">AquaVayU</Link>
          <Link href="/product-info#safety">How Will This Keep Me Safe?</Link>
          <Link href="/product-info#space">Space Requirements</Link>
          <Link href="/product-info#equipment">Equipment Involved</Link>
          <Link href="/product-info#power">Power Requirements</Link>
          <Link href="/product-info#faq">FAQ &mdash; Product</Link>
        </div>
        <div className="mobile-section">
          <div className="mobile-section-title">Sales</div>
          <Link href="/sales#process">Product &amp; Sale Process</Link>
          <Link href="/sales#faq">FAQ &mdash; Sales</Link>
        </div>
        <div className="mobile-section">
          <div className="mobile-section-title">Core Mission</div>
          <Link href="/mission/purpose">Purpose</Link>
          <Link href="/mission#resources">Resources</Link>
          <Link href="/mission#prevention">Drowning Prevention</Link>
        </div>
        <div className="mobile-section">
          <div className="mobile-section-title">Customer Service</div>
          <Link href="/customer-service#product-service">Product Related</Link>
          <Link href="/customer-service#schedule">Schedule Service</Link>
          <Link href="/customer-service#helpline">Helpline</Link>
        </div>
        <div className="mobile-section">
          <div className="mobile-section-title">About Us</div>
          <Link href="/about#team">Our Team</Link>
          <Link href="/about#purpose">Why We Started</Link>
          <Link href="/about#locations">Locations</Link>
        </div>
        <div className="mobile-section">
          <div className="mobile-section-title">Contact</div>
          <Link href="/contact#customer-service">Customer Service</Link>
          <Link href="/contact#sales">Sales</Link>
          <Link href="/contact#feedback">Feedback</Link>
        </div>
      </div>
    </>
  );
}
