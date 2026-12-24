/**
 * Dark maroon footer dedicated to the Booking page.
 */
export default function BookingFooter() {
  return (
    <footer className="bg-burgundy-deep pt-16 pb-8 text-center text-white" role="contentinfo">
      <div className="page-container">
        <div className="mb-10 flex flex-col items-center">
          <div className="mb-4 h-16 w-16">
            <img
              className="h-full w-full object-contain"
              src="/assets/booking-footer-logo.png"
              alt="Logo Mustika Amarta"
              width="64"
              height="64"
            />
          </div>
          <h3 className="m-0 mb-2 font-serif text-[24px] font-bold tracking-[1.2px] text-white">
            Mustika Amarta
          </h3>
          <p className="m-0 font-sans text-[13px] font-semibold tracking-[4.2px] text-gold-warm uppercase">
            MELESTARIKAN BUDAYA, MENGINSPIRASI BANGSA
          </p>
        </div>

        <div className="mx-auto mb-12 grid max-w-[896px] grid-cols-3 gap-10 text-center max-[768px]:grid-cols-1 max-[768px]:gap-7">
          <div>
            <h4 className="m-0 mb-4 inline-block border-b border-white/20 pb-2 font-sans text-[16px] font-bold text-white">
              Kontak
            </h4>
            <p className="m-0 mb-[6px] font-sans text-[14px] text-white/80">
              Email: info@mustikaamarta.com
            </p>
            <p className="m-0 mb-[6px] font-sans text-[14px] text-white/80">
              WA: +62 812-3456-7890
            </p>
          </div>

          <div>
            <h4 className="m-0 mb-4 inline-block border-b border-white/20 pb-2 font-sans text-[16px] font-bold text-white">
              Lokasi
            </h4>
            <p className="m-0 mb-[6px] font-sans text-[14px] text-white/80">
              Sanggar Mustika Amarta
            </p>
            <p className="m-0 mb-[6px] font-sans text-[14px] text-white/80">
              Jawa Timur, Indonesia
            </p>
          </div>

          <div>
            <h4 className="m-0 mb-4 inline-block border-b border-white/20 pb-2 font-sans text-[16px] font-bold text-white">
              Ikuti Kami
            </h4>
            <div className="flex items-center justify-center gap-4">
              <a
                className="font-sans text-[14px] text-white/80 no-underline transition-colors duration-200 hover:text-gold-warm hover:underline"
                href="#booking-form-section"
                aria-label="Instagram Sanggar"
              >
                Instagram
              </a>
              <a
                className="font-sans text-[14px] text-white/80 no-underline transition-colors duration-200 hover:text-gold-warm hover:underline"
                href="#booking-form-section"
                aria-label="YouTube Sanggar"
              >
                YouTube
              </a>
              <a
                className="font-sans text-[14px] text-white/80 no-underline transition-colors duration-200 hover:text-gold-warm hover:underline"
                href="#booking-form-section"
                aria-label="TikTok Sanggar"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="m-0 border-t border-white/10 pt-6 font-sans text-[12px] text-white/70">
          <p className="m-0">&copy; {new Date().getFullYear()} Mustika Amarta. Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
