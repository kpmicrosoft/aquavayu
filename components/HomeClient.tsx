"use client"
import Link from 'next/link';
import Footer from './Footer';

export default function HomeClient() {
  return (
    <>
      <section className="hero">
        <div className="hero-ripple" />
        <div className="hero-ripple" />
        <div className="hero-ripple" />
        <div className="hero-content">
          <div className="hero-badge">Pool Safety, Reimagined</div>
          <h1>Discreet by Design.<br /><em>Steadfast</em> in Purpose.</h1>
          <p className="hero-tagline">aquavayunet</p>
          <p className="hero-desc">An inflatable safety net engineered to protect your loved ones beneath the surface &mdash; so every swim ends in smiles.</p>
          <div className="hero-actions">
            <a href="#how-it-works" className="btn-primary">
              <span>Discover How It Works</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
        <div className="hero-scroll"><span>Scroll</span><div className="scroll-line" /></div>
      </section>

      <section className="story" id="story">
        <div className="story-grid">
          <div className="story-visual">
            <div className="story-visual-inner">
              <div className="pool-family">
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="28" cy="22" r="7" fill="rgba(10,37,64,0.3)" />
                  <path d="M18 44c0-6 4.5-12 10-12s10 6 10 12" fill="rgba(10,37,64,0.2)" />
                  <circle cx="52" cy="24" r="5.5" fill="rgba(10,37,64,0.25)" />
                  <path d="M44 42c0-5 3.5-10 8-10s8 5 8 10" fill="rgba(10,37,64,0.15)" />
                  <circle cx="40" cy="50" r="4" fill="rgba(45,143,202,0.4)" />
                  <path d="M34 62c0-4 2.7-8 6-8s6 4 6 8" fill="rgba(45,143,202,0.25)" />
                </svg>
              </div>
              <div className="safety-net-icon">
                <svg viewBox="0 0 120 40" fill="none">
                  <path d="M10 20h100" stroke="rgba(126,200,155,0.5)" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M10 28h100" stroke="rgba(126,200,155,0.4)" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M20 12v24M40 12v24M60 12v24M80 12v24M100 12v24" stroke="rgba(126,200,155,0.3)" strokeWidth="1" strokeDasharray="3 5" />
                  <circle cx="20" cy="20" r="2" fill="rgba(126,200,155,0.5)" />
                  <circle cx="40" cy="20" r="2" fill="rgba(126,200,155,0.5)" />
                  <circle cx="60" cy="20" r="2" fill="rgba(126,200,155,0.5)" />
                  <circle cx="80" cy="20" r="2" fill="rgba(126,200,155,0.5)" />
                  <circle cx="100" cy="20" r="2" fill="rgba(126,200,155,0.5)" />
                </svg>
              </div>
              <div className="water-surface" />
            </div>
          </div>
          <div className="story-content">
            <p className="section-label">Our Story</p>
            <h2 className="section-heading">Built for Connection.<br />Designed for Safety.</h2>
            <p className="section-subtext">Swimming pools are built for connection &mdash; laughter, celebration, exercise, and unforgettable memories. It&rsquo;s where children learn to float, where friends gather, and where memories are made season after season.</p>
            <p className="section-subtext">AquaVayU was created to help protect those moments. Thoughtfully designed to work in harmony with your pool and backyard, it adds a discreet layer of safety beneath the surface &mdash; one that supports your family without changing how you enjoy your pool.</p>
            <p className="story-quote">&ldquo;When everyone is safe, the system rests quietly, largely out of view. It simply remains ready.&rdquo;</p>
          </div>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <p className="section-label">How It Works</p>
        <h2 className="section-heading">Engineered to Respond &mdash;<br />Not Just Alert</h2>
        <p className="section-subtext">When seconds matter, AquaVayU activates to bring your loved ones to the surface.</p>
        <div className="steps">
          <div className="step">
            <div className="step-icon">
              <svg viewBox="0 0 42 42" fill="none">
                <circle cx="21" cy="21" r="12" stroke="var(--water)" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="21" cy="21" r="5" fill="var(--water)" opacity=".2" />
                <circle cx="21" cy="21" r="2" fill="var(--water)" />
                <path d="M21 9v3M21 30v3M9 21h3M30 21h3" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="step-number">01</p>
            <h3>Detect</h3>
            <p>The system continuously monitors the pool, identifying a potential drowning emergency the moment it occurs.</p>
          </div>
          <div className="step">
            <div className="step-icon">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M12 28c0 0 3-4 9-4s9 4 9 4" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M12 24c0 0 3-4 9-4s9 4 9 4" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
                <path d="M21 14v6" stroke="var(--breath)" strokeWidth="2" strokeLinecap="round" />
                <path d="M18 17l3-3 3 3" stroke="var(--breath)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="step-number">02</p>
            <h3>Inflate &amp; Lift</h3>
            <p>Using compressed air, the anchored safety net inflates and rises &mdash; gently lifting anyone in danger toward the surface through the principle of buoyancy.</p>
          </div>
          <div className="step">
            <div className="step-icon">
              <svg viewBox="0 0 42 42" fill="none">
                <circle cx="21" cy="16" r="5" stroke="var(--water)" strokeWidth="1.5" />
                <path d="M14 30c0-4 3-7 7-7s7 3 7 7" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M28 14l3-3M28 18h4" stroke="var(--breath)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="step-number">03</p>
            <h3>Breathe &amp; Exit</h3>
            <p>Your loved one reaches the surface, able to breathe and safely exit the pool. The system can then be inspected and reset &mdash; ready to stand guard once more.</p>
          </div>
        </div>
      </section>

      <section className="differentiator" id="why">
        <div className="diff-inner">
          <p className="section-label">Why AquaVayU</p>
          <h2 className="section-heading">More Than an Alarm.<br />More Than a Wearable.</h2>
          <p className="section-subtext">An added layer of protection beyond alarms and wearables &mdash; so every swim can end in smiles.</p>
          <div className="diff-grid">
            <div className="diff-card">
              <div className="diff-card-icon">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="var(--water-light)" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
              <h3>Active Physical Protection</h3>
              <p>Unlike alarms that only alert, AquaVayU physically responds &mdash; lifting individuals to the surface when seconds count most.</p>
            </div>
            <div className="diff-card">
              <div className="diff-card-icon">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="var(--water-light)" strokeWidth="1.5" /><path d="M12 6v6l4 2" stroke="var(--water-light)" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
              <h3>Available Day &amp; Night</h3>
              <p>Reusable and always on duty. No wearable to remember. Protection that doesn&rsquo;t depend on perfect compliance.</p>
            </div>
            <div className="diff-card">
              <div className="diff-card-icon">
                <svg viewBox="0 0 24 24" fill="none"><path d="M2 12c0 4.418 4.477 8 10 8s10-3.582 10-8" stroke="var(--water-light)" strokeWidth="1.5" strokeLinecap="round" /><path d="M6 8c1.5-2 3.5-3 6-3s4.5 1 6 3" stroke="var(--water-light)" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
              <h3>Discreet &amp; Custom-Fit</h3>
              <p>Custom-built to fit your pool&rsquo;s unique shape. Modular design installs only where you choose &mdash; preserving the beauty of your space.</p>
            </div>
            <div className="diff-card">
              <div className="diff-card-icon">
                <svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" stroke="var(--water-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3>Peace of Mind</h3>
              <p>Complements human vigilance with engineered reliability. Because even the most attentive families deserve backup.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="promise-inner">
          <p className="section-label">Our Vision</p>
          <h2 className="section-heading">Every Swim Should End in Smiles</h2>
          <div className="promise-lines">
            <p className="promise-line">Because <strong>parents deserve to relax</strong> a little more.</p>
            <p className="promise-line">Because <strong>children deserve the freedom</strong> to play with confidence.</p>
            <p className="promise-line">Because <strong>every swim</strong> should end in smiles.</p>
          </div>
          <p className="section-subtext" style={{ margin: '0 auto', textAlign: 'center' }}>
            AquaVayU doesn&rsquo;t change how your family experiences the water &mdash; it simply adds reassurance beneath it.
          </p>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-inner">
          <p className="section-label">Get Started</p>
          <h2 className="section-heading">Ready to Protect What Matters Most?</h2>
          <p className="section-subtext">Learn how AquaVayU can be custom-fitted for your pool. Reach out to our team today.</p>
          <a href="mailto:kalyan.pisapati@skyramainnovation.com" className="btn-primary">
            <span>Contact Our Team</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
