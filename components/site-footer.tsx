import Image from "next/image";
import SocialLinks from "./social-links";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top page-width">
        <div className="footer-brand">
          <a className="footer-logo" href="/" aria-label="Diboruwa home">
            <Image src="/logo.png" alt="Diboruwa" width={156} height={81} />
          </a>
          <p>
            Delivery for communities, organizations, and local businesses.
          </p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="/who-we-serve">Who we serve</a>
          <a href="/#delivery-needs">Delivery needs</a>
          <a href="/early-access">Get early access</a>
        </div>
        <div className="footer-column">
          <h2>Company</h2>
          <a href="/about">About us</a>
          <a href="/careers">Careers</a>
          <a href="/contact">Contact us</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </div>
        <div className="footer-column footer-contact">
          <h2>For delivery partners</h2>
          <p>
            Organizations and local businesses can share their delivery needs
            through our early-access waitlist.
          </p>
        </div>
        <div className="footer-social">
          <div className="footer-social-follow">
            <h2>Follow us</h2>
            <SocialLinks className="footer-social-links" />
          </div>
          <a className="footer-back-top" href="#main-content">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="page-width footer-bottom-inner">
          <p>© {new Date().getFullYear()} Diboruwa. All rights reserved.</p>
          <p>Building the next chapter of delivery.</p>
        </div>
      </div>
    </footer>
  );
}
