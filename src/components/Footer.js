export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <span className="brand-mark">SRJ</span>
          <span className="brand-name">SRJ Photography</span>
        </div>
        <nav className="footer-nav">
          <a href="#portfolio">Portfolio</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="social-links">
          <a href="#top" aria-label="Instagram">Instagram</a>
          <a href="#top" aria-label="Facebook">Facebook</a>
          <a href="#top" aria-label="Twitter">Twitter</a>
        </div>
      </div>
      <div className="site-footer-bottom">© 2026 SRJ Photography. All rights reserved.</div>
    </footer>
  );
}
