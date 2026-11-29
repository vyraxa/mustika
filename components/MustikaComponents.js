/**
 * Mustika Amarta - Reusable Web Components (Custom Elements)
 * Standard vanilla JavaScript without dependencies.
 */

class MustikaNavbar extends HTMLElement {
  connectedCallback() {
    if (this.children.length === 0) {
      this.innerHTML = `
        <header class="site-header" role="banner">
          <div class="header-inner page-container">
            <a class="brand" href="/" aria-label="Mustika Amarta, beranda">
              <img class="brand-logo" src="assets/brand-logo.svg" alt="" width="47" height="40">
              <span class="brand-text">Mustika Amarta</span>
            </a>
            <button
              class="menu-toggle"
              type="button"
              aria-label="Buka navigasi"
              aria-controls="primary-navigation"
              aria-expanded="false"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <nav class="primary-navigation" id="primary-navigation" aria-label="Navigasi utama">
              <a class="nav-link" href="/">Home</a>
              <a class="nav-link is-active" href="/profile" aria-current="page">Profile</a>
              <a class="nav-link" href="/gallery">Gallery</a>
              <a class="nav-link" href="/booking">Booking</a>
              <a class="button button-daftar" href="/booking">Daftar</a>
            </nav>
          </div>
        </header>
      `;
    }
  }
}

class MustikaFooter extends HTMLElement {
  connectedCallback() {
    if (this.children.length === 0) {
      this.innerHTML = `
        <footer class="site-footer" role="contentinfo">
          <div class="footer-inner page-container">
            <div class="footer-grid">
              <div class="footer-col footer-col-brand">
                <h3 class="footer-heading footer-heading-brand">MUSTIKA AMARTA</h3>
                <p class="footer-text footer-desc">
                  Preserving the silent language of our ancestors through every rhythmic step and graceful gesture.
                </p>
              </div>
              <div class="footer-col footer-col-links">
                <h3 class="footer-heading">QUICK LINKS</h3>
                <ul class="footer-link-list">
                  <li><a class="footer-link" href="/profile#sejarah">About Us</a></li>
                  <li><a class="footer-link" href="/#booking">Contact</a></li>
                  <li><a class="footer-link" href="/profile#koleksi-tari">Dance Heritage</a></li>
                  <li><a class="footer-link" href="/#privacy">Privacy Policy</a></li>
                </ul>
              </div>
              <div class="footer-col footer-col-location">
                <h3 class="footer-heading">LOCATION</h3>
                <address class="footer-address">
                  Jl. Budaya No. 12, Keraton District<br>
                  Yogyakarta, Indonesia
                </address>
                <div class="footer-social-row">
                  <a class="social-icon-btn" href="#" aria-label="Kanal Audio Sanggar">
                    <img src="assets/icon-social-1.svg" alt="" width="17" height="16">
                  </a>
                  <a class="social-icon-btn" href="#" aria-label="Dokumentasi Budaya">
                    <img src="assets/icon-social-2.svg" alt="" width="20" height="16">
                  </a>
                  <a class="social-icon-btn" href="#" aria-label="Komunitas Seni">
                    <img src="assets/icon-social-3.svg" alt="" width="22" height="20">
                  </a>
                </div>
              </div>
            </div>
            <div class="footer-bottom">
              <p class="copyright-text">
                &copy; 2024 Mustika Amarta Dance Studio. Preserving Heritage Through Motion.
              </p>
            </div>
          </div>
        </footer>
      `;
    }
  }
}

if (!customElements.get("mustika-navbar")) {
  customElements.define("mustika-navbar", MustikaNavbar);
}
if (!customElements.get("mustika-footer")) {
  customElements.define("mustika-footer", MustikaFooter);
}
