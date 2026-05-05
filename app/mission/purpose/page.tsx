import Link from 'next/link';
import Footer from '../../../components/Footer';

export default function PurposePage() {
  return (
    <div className="page-dark">
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="page-breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/mission">Core Mission</Link>
            <span className="sep">/</span>
            <span>Purpose</span>
          </div>
          <h1>Our Purpose &mdash;<br />Why We Do <em>This</em></h1>
          <p className="page-hero-subtitle">Every Swim Should End in Smiles</p>
          <p className="page-hero-belief">
            We believe drowning is preventable &mdash; not by luck or hope, but by designing safety into every swim.
          </p>
        </div>
      </section>

      <div className="page-content">
        <div className="content-block">
          <p>Swimming pools are meant for laughter, play, and time with family and friends. But for parents, they can also bring a quiet layer of concern.</p>
          <p>Drowning happens quickly &mdash; often silently &mdash; and it can affect anyone. Young children can slip beneath the surface in seconds. Adults can face risk from fatigue, limited swim skills, sudden health emergencies, or impaired judgment.</p>
        </div>

        <div className="stat-callout">
          <p>Many drowning incidents occur at <strong>residential pools</strong> because of proximity, though a significant number also happen in community pools.</p>
          <p>In cases involving young children, <strong>over half of incidents are linked to gaps in adult supervision</strong> &mdash; even when at least one adult is present.</p>
        </div>

        <div className="content-block">
          <p>Drowning can be fatal or nonfatal. Nonfatal drowning may result in no visible injury, or it can lead to <strong>brain damage, permanent disability, and lifelong psychological trauma</strong>.</p>
          <p>We have all heard heartbreaking stories of well-intentioned adults with limited water safety skills jumping in to rescue someone &mdash; only to become victims themselves.</p>
          <p>Even with fences, alarms, wearables, and watchful adults, real life is imperfect.</p>
        </div>

        <div className="content-divider" />

        <div className="stat-callout">
          <p>Each year in the United States, roughly <strong>4,000 to 4,500 lives</strong> are lost to unintentional drowning.</p>
          <p>Worldwide, over <strong>230,000 people</strong> die annually.</p>
          <p>Behind every number is a family forever changed.</p>
        </div>

        <div className="content-divider" />

        <div className="closing-promise">
          <p>Because <strong>parents deserve more</strong> than constant anxiety.</p>
          <p>Because <strong>children deserve the freedom</strong> to play safely.</p>
          <p>Because <strong>families deserve protection</strong> that works quietly in the background.</p>
        </div>
      </div>

      <div className="cta-band">
        <div className="cta-band-inner">
          <h3>Learn How AquaVayU Protects</h3>
          <p>Discover the engineered safety system designed to bring your loved ones to the surface when seconds matter.</p>
          <a href="mailto:kalyan.pisapati@skyramainnovation.com" className="btn-primary">
            <span>Contact Our Team</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
