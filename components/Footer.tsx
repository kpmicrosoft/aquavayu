import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">aquavayu<em>net</em></div>
            <p>Discreet by Design. Steadfast in Purpose. An inflatable safety net engineered to protect your loved ones.</p>
          </div>
          <div className="footer-col">
            <h4>Product Info</h4>
            <Link href="/product-info">AquaVayU</Link>
            <Link href="/product-info#safety">How It Keeps You Safe</Link>
            <Link href="/product-info#space">Space Requirements</Link>
            <Link href="/product-info#equipment">Equipment</Link>
            <Link href="/product-info#power">Power Requirements</Link>
          </div>
          <div className="footer-col">
            <h4>Core Mission</h4>
            <Link href="/mission/purpose">Purpose</Link>
            <Link href="/mission#resources">Resources</Link>
            <Link href="/mission#prevention">Drowning Prevention</Link>
          </div>
          <div className="footer-col">
            <h4>About Us</h4>
            <Link href="/about#team">Our Team</Link>
            <Link href="/about#purpose">Why We Started</Link>
            <Link href="/about#locations">Locations</Link>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <Link href="/contact#customer-service">Customer Service</Link>
            <Link href="/contact#sales">Sales</Link>
            <Link href="/contact#feedback">Feedback</Link>
          </div>
        </div>
        <div className="footer-bottom">&copy; {new Date().getFullYear()} AquaVayU. All rights reserved. &nbsp;|&nbsp; Discreet by Design. Steadfast in Purpose.</div>
      </div>
    </footer>
  );
}
