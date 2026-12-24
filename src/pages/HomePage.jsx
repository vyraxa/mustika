import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useContent } from "../context/ContentContext";

/**
 * Landing page featuring dynamic hero, heritage story, learning programs, and member registration form.
 */
export default function HomePage() {
  const { sections, programs } = useContent();
  const hero = sections.home_hero || {};
  const heritage = sections.home_heritage || {};
  const bookingCta = sections.home_booking_cta || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  async function handleRegistrationSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("Mengirim pendaftaran...");

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });
      const result = await response.json();

      if (!response.ok) {
        setStatusMessage(result.message || "Pendaftaran tidak berhasil.");
        return;
      }

      setName("");
      setEmail("");
      setStatusMessage(result.message);
    } catch (error) {
      console.error("Registration request failed:", error);
      setStatusMessage("Tidak dapat menghubungi server. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const heroTitleLines = String(hero.title || "").split("\n");

  return (
    <div id="top">
      <Navbar />

      <main>
        {/* Hero */}
        <section
          id="home"
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[clamp(760px,calc(100svh-var(--header-height)),921px)] items-center overflow-hidden bg-burgundy text-white max-[900px]:min-h-[760px] max-[680px]:min-h-[740px]"
        >
          <img
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_42%] opacity-72 mix-blend-luminosity min-[1440px]:object-[center_36%] max-[900px]:object-[58%_center] max-[680px]:object-[57%_center] max-[680px]:opacity-58"
            src={hero.image_url || "/assets/hero-dancer.png"}
            alt={hero.image_alt || "Penari tradisional Mustika Amarta"}
          />
          <div className="hero-shade absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />

          <div className="page-container flex items-center py-24 max-[680px]:py-[100px]">
            <div className="max-w-[672px]">
              <p className="m-0 mb-[10px] font-sans text-[clamp(26px,3vw,40px)] leading-[1.2] font-extrabold tracking-[3.2px] text-gold uppercase max-[680px]:max-w-[520px] max-[680px]:text-[clamp(27px,8vw,38px)] max-[680px]:tracking-[2px]">
                {hero.eyebrow}
              </p>
              <h1
                id="hero-title"
                className="m-0 font-serif text-[clamp(22px,2vw,28px)] leading-[1.35] font-medium text-white max-[680px]:text-[23px]"
              >
                {heroTitleLines.map((line, index) => (
                  <Fragment key={index}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </h1>
              <p className="mt-5 mb-0 max-w-[512px] text-[17px] leading-[1.65] text-white/82 max-[680px]:text-[15px]">
                {hero.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-4 max-[680px]:mt-[26px] max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-3">
                <a
                  className="inline-flex min-h-[48px] min-w-[236px] max-[680px]:w-full items-center justify-center border border-transparent bg-burgundy-soft px-7 py-4 text-center text-[13px] leading-[1.3] font-bold tracking-[1.2px] text-white uppercase no-underline transition-colors duration-150 hover:bg-[#7b101d]"
                  href={hero.cta_primary_href || "#gallery"}
                >
                  {hero.cta_primary_label || "Jelajahi Kelas"}
                </a>
                <a
                  className="inline-flex min-h-[48px] min-w-[206px] max-[680px]:w-full items-center justify-center border border-gold px-6 py-4 text-center text-[13px] leading-[1.3] font-bold tracking-[1.2px] text-gold uppercase no-underline transition-colors duration-150 hover:bg-gold hover:text-burgundy"
                  href={hero.cta_secondary_href || "#profile"}
                >
                  {hero.cta_secondary_label || "Tentang Kami"}
                </a>
              </div>
            </div>
          </div>

          <a
            className="absolute right-[max(32px,calc((100vw-1280px)/2))] bottom-10 inline-flex items-center gap-4 text-[11px] tracking-[0.7px] text-white/70 uppercase no-underline max-[680px]:right-5 max-[680px]:bottom-[22px] max-[680px]:gap-[10px] max-[680px]:text-[9px]"
            href="#profile"
          >
            <span>Scroll to discover</span>
            <span className="h-12 w-[1px] bg-gold-dark max-[680px]:h-[34px]" aria-hidden="true" />
          </a>
        </section>

        {/* Heritage */}
        <section
          id="profile"
          aria-labelledby="heritage-title"
          className="relative isolate overflow-hidden bg-cream py-24 max-[680px]:py-[68px]"
        >
          <div className="heritage-texture-bg absolute inset-0 -z-10 opacity-[0.055]" aria-hidden="true" />

          <div className="page-container grid min-h-[512px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(48px,8vw,112px)] max-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-[900px]:gap-9 max-[680px]:min-h-0 max-[680px]:grid-cols-1 max-[680px]:gap-[34px]">
            <div className="max-w-[470px]">
              <p className="m-0 mb-[14px] text-[23px] leading-[1.4] font-extrabold tracking-[1px] text-gold-dark uppercase max-[680px]:text-[20px]">
                {heritage.eyebrow}
              </p>
              <h2
                id="heritage-title"
                className="m-0 font-serif text-[clamp(22px,2vw,28px)] leading-[1.45] font-normal text-burgundy max-[680px]:text-[23px]"
              >
                {heritage.title}
              </h2>
              <p className="mt-5 mb-0 text-[15px] leading-[1.75] text-ink">{heritage.body}</p>
              {heritage.quote && (
                <blockquote className="mt-5 mb-0 border-l-2 border-gold-dark py-1 pl-6 font-serif text-[15px] leading-[1.8] text-ink italic">
                  {heritage.quote}
                </blockquote>
              )}
              <Link
                className="mt-6 ml-[6px] inline-block border-b border-gold-dark/45 pb-1 text-[12px] font-extrabold tracking-[0.6px] text-gold-dark uppercase no-underline hover:border-gold-dark"
                to={heritage.cta_primary_href || "/profile"}
              >
                {heritage.cta_primary_label || "Lihat Filosofi Kami"}
              </Link>
            </div>

            <figure className="m-0 h-[423px] overflow-hidden max-[900px]:h-[360px] max-[680px]:h-[min(68vw,360px)]">
              <img
                className="h-full w-full object-cover"
                src={heritage.image_url || "/assets/heritage-barongan.jpeg"}
                alt={heritage.image_alt || "Topeng Barongan dan hiasan pertunjukan Reog"}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* Programs */}
        <section
          id="gallery"
          aria-labelledby="programs-title"
          className="bg-cream-deep py-24 max-[680px]:py-[68px]"
        >
          <div className="page-container">
            <div className="mb-16 grid justify-items-center gap-4 text-center max-[680px]:mb-9">
              <h2 id="programs-title" className="m-0 font-serif text-[20px] font-normal text-burgundy">
                Program Pembelajaran
              </h2>
              <div className="relative flex w-full max-w-[320px] items-center justify-center">
                <span
                  className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold-dark to-transparent"
                  aria-hidden="true"
                />
                <img
                  className="absolute h-[15px] w-[30px] bg-cream px-1"
                  src="/assets/program-divider.svg"
                  alt=""
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 items-start gap-8 max-[900px]:gap-5 max-[680px]:grid-cols-1 max-[680px]:gap-[34px]">
              {programs.map((program) => (
                <article key={program.id || program.slug} className="min-w-0">
                  <img
                    className="h-[300px] w-full object-cover max-[900px]:h-[250px] max-[680px]:h-[min(78vw,340px)]"
                    src={program.image_url}
                    alt={program.image_alt}
                    loading="lazy"
                  />
                  <div className="relative mx-auto -mt-[42px] min-h-[220px] w-[calc(100%-32px)] border border-gold-dark/10 bg-cream px-6 pt-[26px] pb-5 max-[900px]:w-[calc(100%-20px)] max-[900px]:px-[18px] max-[680px]:-mt-[30px] max-[680px]:min-h-0 max-[680px]:w-[calc(100%-24px)] max-[680px]:px-5 max-[680px]:pt-[22px] max-[680px]:pb-4">
                    <h3 className="m-0 font-serif text-[17px] leading-[1.5] font-semibold text-burgundy">
                      {program.title}
                    </h3>
                    <p className="mt-2 mb-0 text-[13px] leading-[1.65] text-ink max-[680px]:text-[14px]">
                      {program.description}
                    </p>
                    {program.price_label && (
                      <div className="mt-[18px] flex min-h-[40px] items-end justify-between gap-3 border-t border-gold-dark/14 pt-[14px] text-[12px] font-bold tracking-[0.3px] text-gold-dark uppercase">
                        <span>{program.price_label}</span>
                        <a
                          className="inline-flex h-8 w-8 items-center justify-center"
                          href={program.cta_href || "#booking"}
                          aria-label={program.cta_aria_label || `Daftar ${program.title}`}
                        >
                          <img className="h-4 w-4" src="/assets/icon-arrow.svg" alt="" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Registration CTA */}
        <section
          id="booking"
          aria-labelledby="booking-title"
          className="bg-burgundy py-24 text-white max-[680px]:py-[68px]"
        >
          <div className="mx-auto w-[min(100%-64px,896px)] text-center max-[680px]:w-[min(100%-40px,896px)]">
            <p className="m-0 mb-5 text-[20px] leading-[1.4] font-extrabold tracking-[1.6px] text-gold uppercase max-[680px]:text-[17px]">
              {bookingCta.eyebrow}
            </p>
            <h2
              id="booking-title"
              className="m-0 font-serif text-[22px] leading-[1.45] font-normal text-white max-[680px]:text-[23px]"
            >
              {bookingCta.title}
            </h2>
            <p className="mx-auto mt-6 mb-0 max-w-[700px] text-[14px] leading-[1.75] text-white/74 max-[680px]:text-[13px]">
              {bookingCta.body}
            </p>

            <form
              className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-6 text-left max-[900px]:grid-cols-2 max-[900px]:gap-[14px] max-[680px]:mt-[30px] max-[680px]:grid-cols-1"
              onSubmit={handleRegistrationSubmit}
            >
              <label className="grid min-h-[74px] gap-[5px] border-b border-gold-dark bg-cream/5 px-4 py-3 focus-within:border-gold">
                <span className="text-[11px] font-bold tracking-[0.5px] text-gold uppercase">
                  Nama lengkap
                </span>
                <input
                  className="w-full min-w-0 border-0 bg-transparent p-0 text-[14px] text-white outline-0 placeholder:text-white/55"
                  name="name"
                  type="text"
                  placeholder="Nama Anda..."
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </label>

              <label className="grid min-h-[74px] gap-[5px] border-b border-gold-dark bg-cream/5 px-4 py-3 focus-within:border-gold">
                <span className="text-[11px] font-bold tracking-[0.5px] text-gold uppercase">
                  Email
                </span>
                <input
                  className="w-full min-w-0 border-0 bg-transparent p-0 text-[14px] text-white outline-0 placeholder:text-white/55"
                  name="email"
                  type="email"
                  placeholder="email@contoh.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>

              <button
                className="inline-flex min-h-[64px] cursor-pointer items-center justify-center border border-transparent bg-gold px-[26px] py-4 text-center text-[13px] leading-[1.3] font-bold tracking-[1.2px] whitespace-nowrap text-white uppercase transition-colors duration-150 hover:bg-[#c8a515] disabled:cursor-wait disabled:opacity-65 max-[900px]:col-span-full max-[680px]:col-auto max-[680px]:w-full"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Mengirim..." : bookingCta.cta_primary_label || "Daftar Sekarang"}
              </button>
            </form>

            <p className="mt-4 mb-0 min-h-[24px] text-[13px] text-[#f5d875]" role="status" aria-live="polite">
              {statusMessage}
            </p>
          </div>
        </section>
      </main>

      <Footer variant="home" />
    </div>
  );
}
