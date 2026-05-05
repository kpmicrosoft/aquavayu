import Footer from '../../components/Footer';

export default function ProductInfoPage() {
  return (
    <>
      <main style={{ paddingTop: '8rem', paddingBottom: '4rem', maxWidth: '780px', margin: '0 auto', padding: '8rem 4vw 4rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 300, color: 'var(--deep-ocean)', marginBottom: '2rem' }}>Product Info</h1>

        <section id="aquavayu" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>AquaVayU</h2>
          <p>Overview of AquaVayU product, mission and value proposition.</p>
        </section>

        <section id="safety" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>How Will This Keep Me Safe?</h2>
          <p>Details on safety features and benefits.</p>
        </section>

        <section id="space" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>Space Requirements</h2>
          <p>Physical footprint and installation notes.</p>
        </section>

        <section id="equipment" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>Equipment Involved</h2>
          <p>List of equipment included and optional accessories.</p>
        </section>

        <section id="power" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>Power Requirements &amp; Consumption</h2>
          <p>Power needs and battery / backup information.</p>
        </section>

        <section id="faq" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--deep-ocean)' }}>FAQ &mdash; Product</h2>
          <p>Common product questions and answers.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
