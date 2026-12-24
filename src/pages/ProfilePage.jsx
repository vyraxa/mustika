import { useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrnamentDivider from "../components/OrnamentDivider";
import { CLASSIC_DANCES, INSTRUCTORS, TRADITIONAL_MUSIC } from "../data/content";

/**
 * Profile page showcasing studio history, classical dances, traditional instruments, and instructors.
 */
export default function ProfilePage() {
  const trackRef = useRef(null);

  function handleScrollInstructors() {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= maxScrollLeft - 10) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: 300, behavior: "smooth" });
    }
  }

  return (
    <div id="top" className="relative min-h-screen bg-cream">
      <div
        className="profile-pattern-bg pointer-events-none fixed inset-0 z-0 opacity-5"
        aria-hidden="true"
      />

      <Navbar />

      <main id="main-content" className="relative z-[1]">
        {/* HeroSection */}
        <section
          aria-labelledby="profile-hero-title"
          className="relative flex min-h-[614px] w-full items-center justify-center overflow-hidden max-[768px]:min-h-[480px]"
        >
          <div className="absolute inset-0 z-[1]">
            <img
              className="h-full w-full object-cover object-[center_30%]"
              src="/assets/profile-hero-banner.png"
              alt="Penari tradisional Mustika Amarta"
              loading="eager"
            />
          </div>
          <div className="absolute inset-0 z-[2] bg-burgundy/40" aria-hidden="true" />

          <div className="page-container relative z-[3] flex max-w-[896px] flex-col items-center gap-4 px-6 py-20 text-center">
            <p className="m-0 font-sans text-[16px] font-medium tracking-[4.8px] text-gold-pale uppercase max-[768px]:text-[13px] max-[768px]:tracking-[3px]">
              WARISAN BUDAYA NUSANTARA
            </p>
            <h1
              id="profile-hero-title"
              className="m-0 font-serif text-[48px] leading-[1.2] font-bold tracking-[-0.96px] text-white [text-shadow:0_2px_14px_rgb(0_0_0/35%)] max-[768px]:text-[32px] max-[768px]:leading-[1.25]"
            >
              Menjaga Marwah Melalui Gerak
            </h1>
            <blockquote className="m-0 mt-2 max-w-[672px] font-sans text-[18px] leading-[1.6] text-white/90 not-italic max-[768px]:text-[15px]">
              &ldquo;Seni bukan hanya tentang keindahan, melainkan tentang bagaimana kita merawat akar
              sejarah dalam setiap jentikan jari.&rdquo;
            </blockquote>
          </div>
        </section>

        {/* SejarahSection */}
        <section id="sejarah" aria-labelledby="sejarah-title" className="py-24 max-[768px]:py-16">
          <div className="page-container grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-16 max-[1024px]:gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-9">
            <div>
              <p className="m-0 mb-2 font-sans text-[16px] font-semibold tracking-[1px] text-gold-dark uppercase">
                SEJARAH SANGGAR
              </p>
              <h2
                id="sejarah-title"
                className="mt-2 mb-5 font-serif text-[36px] leading-[1.25] font-semibold tracking-[-0.36px] text-burgundy max-[768px]:text-[28px]"
              >
                Perjalanan Mustika Amarta
                <br />
                Sejak 1982
              </h2>
              <div className="mb-7 flex flex-col gap-4">
                <p className="m-0 font-sans text-[16px] leading-[1.65] text-ink">
                  Didirikan di jantung Yogyakarta, Mustika Amarta bermula dari visi seorang empu tari
                  yang ingin memastikan keaslian gerak tradisi tidak tergerus zaman. Selama empat
                  dekade, kami telah menjadi kawah candradimuka bagi ribuan penari dari berbagai
                  penjuru dunia.
                </p>
                <p className="m-0 font-sans text-[16px] leading-[1.65] text-ink">
                  Filosofi kami adalah &lsquo;Nguri-uri Kabudayan&rsquo;, sebuah komitmen tanpa henti
                  untuk melestarikan, mengembangkan, dan mempresentasikan keagungan tari klasik dengan
                  standar artistik tertinggi.
                </p>
              </div>
              <div>
                <a
                  className="inline-flex items-center justify-center rounded-[2px] border border-gold-dark bg-transparent px-[33px] py-[13px] font-sans text-[16px] font-medium tracking-[0.5px] text-gold-dark uppercase no-underline transition-all duration-250 hover:-translate-y-0.5 hover:bg-gold-dark hover:text-white hover:shadow-[0_4px_14px_rgb(115_92_0/20%)]"
                  href="#koleksi-tari"
                >
                  BACA SELENGKAPNYA
                </a>
              </div>
            </div>

            <div className="relative">
              <div
                className="pointer-events-none absolute top-4 -right-4 -bottom-4 left-4 z-[1] rounded border border-gold-dark/20 max-[768px]:hidden"
                aria-hidden="true"
              />
              <figure className="relative z-[2] m-0 overflow-hidden rounded shadow-[0_12px_32px_rgb(65_0_7/8%)]">
                <img
                  className="block h-auto w-full object-cover"
                  src="/assets/profile-history.png"
                  alt="Dokumentasi pertunjukan tari klasik Mustika Amarta"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* KoleksiTariSection */}
        <section id="koleksi-tari" aria-labelledby="koleksi-title" className="py-24 max-[768px]:py-16">
          <div className="page-container">
            <div className="mb-12 flex flex-col items-center text-center">
              <p className="m-0 mb-2 font-sans text-[16px] font-semibold tracking-[1px] text-gold-dark uppercase">
                KOLEKSI TARI
              </p>
              <h2
                id="koleksi-title"
                className="m-0 mb-4 font-serif text-[36px] leading-[1.3] font-semibold tracking-[-0.36px] text-burgundy max-[768px]:text-[28px]"
              >
                Khasanah Gerak Klasik
              </h2>
              <OrnamentDivider variant="svg" />
            </div>

            <div className="grid grid-cols-3 gap-8 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[768px]:gap-7">
              {CLASSIC_DANCES.map((dance) => (
                <article
                  key={dance.id}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-gold-dark/10 bg-cream transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgb(65_0_7/8%)]"
                >
                  <div className="relative h-[320px] overflow-hidden bg-[#e9e1dc] max-[768px]:h-[250px]">
                    <img
                      className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-[1.04]"
                      src={dance.image}
                      alt={dance.alt}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-8">
                    <h3 className="m-0 font-serif text-[28px] leading-[1.4] font-semibold text-burgundy">
                      {dance.title}
                    </h3>
                    <p className="m-0 flex-1 font-sans text-[16px] leading-[1.6] text-ink">
                      {dance.description}
                    </p>
                    <div className="mt-2">
                      <Link
                        className="inline-block border-b border-gold-dark/30 pb-[2px] font-sans text-[16px] font-medium text-gold-dark no-underline transition-all duration-200 hover:border-gold-dark hover:tracking-[0.5px]"
                        to={dance.actionHref}
                      >
                        {dance.actionLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MusikTradisionalSection */}
        <section id="musik" aria-labelledby="musik-title" className="py-24 max-[768px]:py-16">
          <div className="page-container">
            <div className="mb-12 flex flex-col items-center text-center">
              <p className="m-0 mb-2 font-sans text-[16px] font-semibold tracking-[1px] text-gold-dark uppercase">
                ALUNAN INSTRUMEN
              </p>
              <h2
                id="musik-title"
                className="m-0 mb-4 font-serif text-[36px] leading-[1.3] font-semibold tracking-[-0.36px] text-burgundy max-[768px]:text-[28px]"
              >
                Khazanah Musik Tradisional
              </h2>
              <OrnamentDivider variant="svg" />
              <p className="mx-auto mt-4 mb-0 max-w-[672px] text-center font-sans text-[16px] leading-[1.6] text-ink">
                Musik adalah jiwa dari setiap tarian. Temukan kekayaan bunyi nusantara yang mengiringi
                setiap langkah dan ekspresi kami.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 max-[768px]:gap-7">
              {TRADITIONAL_MUSIC.map((instrument) => (
                <article
                  key={instrument.id}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-gold-dark/5 bg-sand transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgb(65_0_7/8%)]"
                >
                  <div className="h-[288px] overflow-hidden bg-[#e9e1dc] max-[768px]:h-[230px]">
                    <img
                      className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-[1.04]"
                      src={instrument.image}
                      alt={instrument.alt}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 px-8 pt-[31px] pb-10">
                    <h3 className="m-0 font-serif text-[28px] leading-[1.4] font-semibold text-burgundy">
                      {instrument.title}
                    </h3>
                    <p className="m-0 font-sans text-[16px] leading-[1.6] text-ink">
                      {instrument.description}
                    </p>
                    <ul
                      className="m-0 flex list-none flex-col gap-2 p-0 pt-2"
                      aria-label={instrument.featuresAriaLabel}
                    >
                      {instrument.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 font-sans text-[16px] text-ink"
                        >
                          <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-gold-dark" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PengajarSection */}
        <section id="pengajar" aria-labelledby="pengajar-title" className="py-24 max-[768px]:py-16">
          <div className="page-container">
            <div className="mb-12 flex items-end justify-between gap-8 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4">
              <div className="max-w-[680px]">
                <p className="m-0 mb-2 font-sans text-[16px] font-semibold tracking-[1px] text-gold-dark uppercase">
                  MAESTRO KAMI
                </p>
                <h2
                  id="pengajar-title"
                  className="m-0 mb-3 font-serif text-[36px] leading-[1.3] font-semibold tracking-[-0.36px] text-burgundy max-[768px]:text-[28px]"
                >
                  Para Pengajar Amarta
                </h2>
                <p className="m-0 font-sans text-[16px] leading-[1.6] text-ink">
                  Di balik setiap pertunjukan yang memukau, terdapat dedikasi para pengajar ahli yang
                  telah mendedikasikan hidupnya untuk keaslian gerak.
                </p>
              </div>

              <div className="shrink-0 max-[768px]:hidden">
                <button
                  className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-[2px] border border-[#897170] bg-transparent transition-all duration-250 hover:border-burgundy hover:bg-burgundy"
                  type="button"
                  aria-label="Gulir pengajar berikutnya"
                  onClick={handleScrollInstructors}
                >
                  <img
                    className="transition-[filter] group-hover:brightness-0 group-hover:invert"
                    src="/assets/icon-arrow-slider.svg"
                    alt=""
                    width="16"
                    height="16"
                  />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              id="pengajar-track"
              className="grid grid-cols-4 gap-6 max-[1024px]:grid-cols-2 max-[768px]:flex max-[768px]:snap-x max-[768px]:snap-mandatory max-[768px]:gap-4 max-[768px]:overflow-x-auto max-[768px]:pb-4"
            >
              {INSTRUCTORS.map((instructor) => (
                <article
                  key={instructor.id}
                  className="group flex flex-col items-center gap-1 text-center transition-transform duration-300 hover:-translate-y-1 max-[768px]:flex-[0_0_260px] max-[768px]:snap-start"
                >
                  <div className="h-[382px] w-full overflow-hidden rounded-[2px] bg-[#e9e1dc] max-[768px]:h-[320px]">
                    <img
                      className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                      src={instructor.image}
                      alt={instructor.name}
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="mt-4 mb-[2px] font-serif text-[20px] leading-[30px] font-normal text-burgundy">
                      {instructor.name}
                    </h4>
                    <p className="m-0 font-sans text-[11px] font-bold tracking-[1.5px] text-gold-dark uppercase">
                      {instructor.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="editorial" />
    </div>
  );
}
