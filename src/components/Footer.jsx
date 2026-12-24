import { Link } from "react-router-dom";

/**
 * Standard light footer used across Home, Profile, and Gallery pages.
 */
export default function Footer({ variant = "home" }) {
  if (variant === "editorial") {
    return (
      <footer className="border-t border-[#a16207]/12 bg-[#f5f5f4]" role="contentinfo">
        <div className="page-container py-12 max-[680px]:pt-10 max-[680px]:pb-7">
          <div className="grid grid-cols-3 gap-8 pb-12 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[680px]:gap-[34px] max-[680px]:pb-[34px]">
            <div className="max-[1024px]:col-span-full">
              <h3 className="m-0 mb-4 font-serif text-[18px] font-semibold tracking-[0.9px] text-[#7f1d1d] uppercase">
                MUSTIKA AMARTA
              </h3>
              <p className="m-0 max-w-[360px] font-sans text-[16px] leading-[1.65] text-muted">
                Preserving the silent language of our ancestors through every rhythmic step and graceful gesture.
              </p>
            </div>

            <div>
              <h3 className="m-0 mb-4 font-sans text-[16px] font-bold tracking-[0.5px] text-burgundy uppercase">
                QUICK LINKS
              </h3>
              <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
                <li>
                  <Link
                    className="font-sans text-[16px] leading-[1.65] text-muted no-underline transition-all duration-200 hover:pl-1 hover:text-burgundy"
                    to="/profile#sejarah"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-sans text-[16px] leading-[1.65] text-muted no-underline transition-all duration-200 hover:pl-1 hover:text-burgundy"
                    to="/booking"
                  >
                    Contact &amp; Booking
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-sans text-[16px] leading-[1.65] text-muted no-underline transition-all duration-200 hover:pl-1 hover:text-burgundy"
                    to="/profile#koleksi-tari"
                  >
                    Dance Heritage
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-sans text-[16px] leading-[1.65] text-muted no-underline transition-all duration-200 hover:pl-1 hover:text-burgundy"
                    to="/#booking"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="m-0 mb-4 font-sans text-[16px] font-bold tracking-[0.5px] text-burgundy uppercase">
                LOCATION
              </h3>
              <address className="font-sans text-[16px] leading-[1.65] text-muted not-italic">
                Jl. Budaya No. 12, Keraton District
                <br />
                Yogyakarta, Indonesia
              </address>
              <div className="mt-4 flex items-center gap-4">
                <a
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-dark/8 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-dark group"
                  href="#top"
                  aria-label="Kanal Audio Sanggar"
                >
                  <img
                    className="transition-[filter] group-hover:brightness-0 group-hover:invert"
                    src="/assets/icon-social-1.svg"
                    alt=""
                    width="17"
                    height="16"
                  />
                </a>
                <a
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-dark/8 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-dark group"
                  href="#top"
                  aria-label="Dokumentasi Budaya"
                >
                  <img
                    className="transition-[filter] group-hover:brightness-0 group-hover:invert"
                    src="/assets/icon-social-2.svg"
                    alt=""
                    width="20"
                    height="16"
                  />
                </a>
                <a
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-dark/8 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-dark group"
                  href="#top"
                  aria-label="Komunitas Seni"
                >
                  <img
                    className="transition-[filter] group-hover:brightness-0 group-hover:invert"
                    src="/assets/icon-social-3.svg"
                    alt=""
                    width="22"
                    height="20"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-[#a16207]/12 pt-6 text-center">
            <p className="m-0 font-sans text-[14px] leading-[20px] text-burgundy-brand">
              &copy; {new Date().getFullYear()} Mustika Amarta Dance Studio. Preserving Heritage Through Motion.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#a16207]/12 bg-[#f5f5f4]" role="contentinfo">
      <div className="page-container py-12 max-[680px]:pt-10 max-[680px]:pb-7">
        <div className="grid grid-cols-3 gap-8 pb-12 max-[680px]:grid-cols-1 max-[680px]:gap-[34px] max-[680px]:pb-[34px]">
          <section aria-label="Tentang Mustika Amarta">
            <h2 className="m-0 mb-4 font-serif text-[18px] font-bold text-[#7f1d1d]">
              Mustika Amarta
            </h2>
            <p className="m-0 max-w-[320px] max-[680px]:max-w-[360px] text-[13px] leading-[1.8] text-muted">
              Melestarikan warisan melalui gerak, mendidik generasi dengan etika dan estetika.
            </p>
          </section>

          <nav className="flex flex-col items-start gap-[6px]" aria-label="Navigasi footer">
            <h2 className="m-0 mb-2 font-sans text-[14px] font-bold tracking-[0.3px] text-burgundy uppercase">
              Navigasi
            </h2>
            <Link
              className="text-[13px] leading-[1.8] text-muted no-underline hover:text-burgundy"
              to="/profile"
            >
              Tentang Kami
            </Link>
            <Link
              className="text-[13px] leading-[1.8] text-muted no-underline hover:text-burgundy"
              to="/booking"
            >
              Booking / Kontak
            </Link>
            <Link
              className="text-[13px] leading-[1.8] text-muted no-underline hover:text-burgundy"
              to="/gallery"
            >
              Warisan Tari
            </Link>
            <Link
              className="text-[13px] leading-[1.8] text-muted no-underline hover:text-burgundy"
              to="/#booking"
            >
              Kebijakan Privasi
            </Link>
          </nav>

          <section aria-label="Informasi kontak">
            <h2 className="m-0 mb-3 font-sans text-[14px] font-bold tracking-[0.3px] text-burgundy uppercase">
              Kontak
            </h2>
            <p className="m-0 mb-[6px] flex items-center text-[13px] leading-[1.8] text-muted">
              <span>Jl. Budaya Luhur No. 12, Jakarta Selatan</span>
            </p>
            <a
              className="m-0 mb-[6px] flex items-center text-[13px] leading-[1.8] text-muted no-underline hover:text-burgundy"
              href="tel:+62215551234"
            >
              <span>+62 21 555 1234</span>
            </a>
            <div className="flex items-center gap-4 pt-3" aria-label="Akses cepat">
              <Link
                className="inline-flex h-5 w-5 items-center justify-center"
                to="/#home"
                aria-label="Kembali ke beranda"
              >
                <img className="h-[18px] w-[18px] object-contain" src="/assets/icon-globe.svg" alt="" />
              </Link>
              <Link
                className="inline-flex h-5 w-5 items-center justify-center"
                to="/#booking"
                aria-label="Buka formulir pendaftaran"
              >
                <img className="h-[18px] w-[18px] object-contain" src="/assets/icon-email.svg" alt="" />
              </Link>
              <a
                className="inline-flex h-5 w-5 items-center justify-center"
                href="tel:+62215551234"
                aria-label="Hubungi melalui telepon"
              >
                <img className="h-[18px] w-[18px] object-contain" src="/assets/icon-phone.svg" alt="" />
              </a>
            </div>
          </section>
        </div>

        <div className="border-t border-[#a16207]/12 pt-6 text-center">
          <p className="m-0 font-serif text-[11px] max-[680px]:text-[10px] leading-[1.7] text-burgundy-brand">
            &copy; {new Date().getFullYear()} Mustika Amarta Dance Studio. Preserving Heritage Through Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
