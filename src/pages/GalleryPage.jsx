import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrnamentDivider from "../components/OrnamentDivider";
import LightboxModal from "../components/LightboxModal";
import { useContent } from "../context/ContentContext";

/**
 * Gallery page displaying dynamic dance photographs, interactive lightbox, and call-to-action.
 */
export default function GalleryPage() {
  const { sections, gallery } = useContent();
  const hero = sections.gallery_hero || {};
  const cta = sections.gallery_cta || {};

  const [selectedItem, setSelectedItem] = useState(null);
  const [archiveStatus, setArchiveStatus] = useState("idle");

  function handleLoadMore() {
    if (archiveStatus !== "idle") return;
    setArchiveStatus("loading");
    setTimeout(() => {
      setArchiveStatus("done");
    }, 600);
  }

  const loadMoreLabel =
    archiveStatus === "loading"
      ? "MEMUAT ARSIP..."
      : archiveStatus === "done"
        ? "SEMUA ARSIP TELAH DITAMPILKAN"
        : "VIEW MORE ARCHIVES";

  return (
    <div id="top" className="relative min-h-screen bg-cream">
      <div
        className="profile-pattern-bg pointer-events-none fixed inset-0 z-0 opacity-5"
        aria-hidden="true"
      />

      <Navbar />

      <main id="main-content" className="relative z-[1]">
        {/* GalleryHero */}
        <section
          aria-labelledby="gallery-hero-title"
          className="pt-[88px] pb-12 text-center max-[680px]:pt-14 max-[680px]:pb-9"
        >
          <div className="page-container flex flex-col items-center">
            <p className="m-0 mb-3 font-sans text-[16px] font-semibold tracking-[1.6px] text-gold-dark uppercase">
              {hero.eyebrow}
            </p>
            <h1
              id="gallery-hero-title"
              className="m-0 mb-4 font-serif text-[48px] leading-[1.2] font-bold tracking-[-0.96px] text-burgundy max-[680px]:text-[32px]"
            >
              {hero.title}
            </h1>
            <p className="mx-auto mb-7 max-w-[672px] font-sans text-[16px] leading-[1.6] text-ink">
              {hero.body}
            </p>
            <OrnamentDivider variant="star" />
          </div>
        </section>

        {/* GalleryGrid */}
        <section id="gallery-grid" aria-label="Arsip Galeri Foto" className="pb-24">
          <div className="page-container">
            <div className="mb-14 grid grid-cols-3 gap-8 max-[1024px]:grid-cols-2 max-[1024px]:gap-6 max-[680px]:grid-cols-1 max-[680px]:gap-5">
              {gallery.map((item) => (
                <article
                  key={item.id || item.slug}
                  className="group flex cursor-pointer flex-col gap-[18px] rounded-[2px] border border-gold-dark/10 bg-sand px-[9px] pt-[9px] pb-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-dark/25 hover:shadow-[0_16px_36px_rgb(65_0_7/8%)]"
                  onClick={() => setSelectedItem(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Lihat pratinjau ${item.title}`}
                >
                  <div className="relative h-[206px] overflow-hidden rounded-[2px] bg-[#e9e1dc] max-[680px]:h-[220px]">
                    <img
                      className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-105"
                      src={item.image_url}
                      alt={item.image_alt}
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-burgundy/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 shadow-[0_4px_12px_rgb(0_0_0/15%)] transition-transform duration-250 group-hover:scale-110">
                        <img
                          src="/assets/icon-gallery-expand.svg"
                          alt=""
                          width="27"
                          height="27"
                        />
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 px-3">
                    <p className="m-0 font-sans text-[13px] font-semibold tracking-[0.5px] text-gold-dark uppercase">
                      {item.eyebrow}
                    </p>
                    <h3 className="m-0 font-serif text-[20px] leading-[1.4] font-normal text-burgundy">
                      {item.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination / Load More */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="flex w-16 items-center gap-2" aria-hidden="true">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold-dark" />
                <span className="text-[14px] leading-none text-gold-dark">✦</span>
              </div>
              <button
                className="cursor-pointer border-0 bg-transparent px-4 py-2 font-sans text-[16px] font-semibold tracking-[1.6px] text-gold-dark uppercase transition-all duration-250 hover:-translate-y-0.5 hover:text-burgundy disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0"
                type="button"
                aria-label="Lihat arsip foto lainnya"
                disabled={archiveStatus !== "idle"}
                onClick={handleLoadMore}
              >
                {loadMoreLabel}
              </button>
              <div className="flex w-16 items-center gap-2" aria-hidden="true">
                <span className="text-[14px] leading-none text-gold-dark">✦</span>
                <span className="h-[1px] flex-1 bg-gradient-to-r from-gold-dark to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* GalleryCTA */}
        <section
          aria-labelledby="cta-title"
          className="relative overflow-hidden bg-burgundy-soft py-[88px] text-center text-white max-[680px]:py-16"
        >
          <div className="page-container flex max-w-[680px] flex-col items-center gap-[14px]">
            <h2
              id="cta-title"
              className="m-0 font-serif text-[36px] leading-[1.3] font-semibold tracking-[-0.36px] text-gold-pale max-[680px]:text-[28px]"
            >
              {cta.title}
            </h2>
            <p className="m-0 mb-4 font-sans text-[16px] leading-[1.6] text-cream/90">{cta.body}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 max-[680px]:w-full max-[680px]:flex-col">
              <Link
                className="inline-flex items-center justify-center rounded-[2px] bg-gold-dark px-9 py-[15px] font-sans text-[16px] font-semibold tracking-[0.5px] text-white uppercase no-underline transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#917500] hover:shadow-[0_4px_14px_rgb(0_0_0/25%)] max-[680px]:w-full"
                to={cta.cta_primary_href || "/booking"}
              >
                {cta.cta_primary_label || "BOOK A PERFORMANCE"}
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-[2px] border border-gold-dark bg-transparent px-9 py-[15px] font-sans text-[16px] font-semibold tracking-[0.5px] text-gold-pale uppercase no-underline transition-all duration-250 hover:-translate-y-0.5 hover:border-gold-pale hover:bg-gold-dark/20 hover:text-white max-[680px]:w-full"
                to={cta.cta_secondary_href || "/#booking"}
              >
                {cta.cta_secondary_label || "INQUIRE CLASSES"}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="editorial" />

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
