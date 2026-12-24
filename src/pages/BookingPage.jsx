import { useState } from "react";
import Navbar from "../components/Navbar";
import BookingFooter from "../components/BookingFooter";
import { useContent } from "../context/ContentContext";

const INITIAL_FORM = {
  name: "",
  phone: "",
  location: "",
  event_date: "",
  dancer_count: "",
  event_type: "",
  notes: ""
};

/**
 * Booking page with performance booking form (/api/bookings) and dynamic event types.
 */
export default function BookingPage() {
  const { sections, eventTypes } = useContent();
  const hero = sections.booking_hero || {};

  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const phone = form.phone.trim();
    const location = form.location.trim();
    const eventDate = form.event_date;
    const eventType = form.event_type;

    if (!name || !phone || !location || !eventDate || !eventType) {
      setAlert({
        type: "error",
        message: "Mohon lengkapi semua bidang yang wajib diisi."
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          location,
          event_date: eventDate,
          dancer_count: form.dancer_count ? parseInt(form.dancer_count, 10) : null,
          event_type: eventType,
          notes: form.notes.trim()
        })
      });

      const data = await response.json();

      if (response.ok) {
        setAlert({
          type: "success",
          message:
            data.message ||
            "Permintaan booking berhasil dikirim! Tim kami akan segera menghubungi Anda."
        });
        setForm(INITIAL_FORM);
      } else {
        setAlert({
          type: "error",
          message: data.message || "Gagal mengirim permintaan. Silakan coba lagi."
        });
      }
    } catch (error) {
      console.error("Booking request failed:", error);
      setAlert({
        type: "error",
        message: "Tidak dapat menghubungi server. Silakan coba lagi."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const cardEventTypes = eventTypes.filter((item) => item.show_card !== false);

  return (
    <div id="top" className="relative min-h-screen bg-cream">
      <div
        className="profile-pattern-bg pointer-events-none fixed inset-0 z-0 opacity-5"
        aria-hidden="true"
      />

      <Navbar />

      <main id="main-content" className="relative z-[1]">
        {/* BookingHero */}
        <section
          aria-labelledby="booking-hero-title"
          className="pt-[72px] pb-10 text-center max-[768px]:pt-14 max-[768px]:pb-8"
        >
          <div className="page-container flex flex-col items-center">
            <p className="m-0 mb-[10px] font-serif text-[clamp(32px,5vw,48px)] font-bold tracking-[2.4px] text-gold-warm uppercase">
              {hero.eyebrow}
            </p>
            <h1
              id="booking-hero-title"
              className="m-0 mb-4 font-serif text-[clamp(22px,3.5vw,30px)] leading-[1.25] font-bold text-burgundy-deep"
            >
              {hero.title}
            </h1>
            <p className="mx-auto mb-6 max-w-[672px] font-sans text-[17px] leading-[1.65] text-ink">
              {hero.body}
            </p>

            <div className="mb-9 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-[1px] w-20 bg-gold-warm" />
              <span className="text-[18px] leading-none text-gold-warm">⬥</span>
              <span className="h-[1px] w-20 bg-gold-warm" />
            </div>

            <figure className="mx-auto w-full max-w-[1074px] overflow-hidden rounded-[12px] shadow-[0_16px_40px_rgb(74_4_4/12%)]">
              <img
                className="block h-auto w-full object-cover"
                src={hero.image_url || "/assets/booking-reog.png"}
                alt={hero.image_alt || "Pementasan Reog Ponorogo Mustika Amarta"}
                loading="eager"
              />
            </figure>
          </div>
        </section>

        {/* BookingForm */}
        <section
          id="booking-form-section"
          aria-labelledby="form-booking-title"
          className="pt-10 pb-20"
        >
          <div className="page-container">
            <div className="mx-auto max-w-[1024px] rounded-[32px] border border-gold-warm/35 bg-white/75 px-14 pt-12 pb-14 shadow-[0_20px_25px_-5px_rgb(0_0_0/6%),0_8px_10px_-6px_rgb(0_0_0/4%)] backdrop-blur-[10px] max-[768px]:rounded-[20px] max-[768px]:px-5 max-[768px]:pt-8 max-[768px]:pb-10">
              <div className="mb-10 flex items-center justify-center gap-6">
                <span className="h-[1px] flex-1 bg-gold-warm/45" aria-hidden="true" />
                <h2
                  id="form-booking-title"
                  className="m-0 text-center font-serif text-[28px] font-bold tracking-[1.5px] text-burgundy-deep uppercase"
                >
                  FORM BOOKING
                </h2>
                <span className="h-[1px] flex-1 bg-gold-warm/45" aria-hidden="true" />
              </div>

              <form id="main-booking-form" noValidate onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-[768px]:grid-cols-1 max-[768px]:gap-5">
                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-name"
                    >
                      NAMA PEMESAN
                    </label>
                    <input
                      type="text"
                      id="booking-name"
                      name="name"
                      className="w-full rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 placeholder:text-[#9ca3af] focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      placeholder="Tulis nama lengkap Anda"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-phone"
                    >
                      NOMOR WHATSAPP
                    </label>
                    <input
                      type="tel"
                      id="booking-phone"
                      name="phone"
                      className="w-full rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 placeholder:text-[#9ca3af] focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      placeholder="Contoh: 0812xxxxxxxx"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-location"
                    >
                      LOKASI ACARA
                    </label>
                    <input
                      type="text"
                      id="booking-location"
                      name="location"
                      className="w-full rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 placeholder:text-[#9ca3af] focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      placeholder="Tulis lokasi acara"
                      value={form.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-date"
                    >
                      TANGGAL ACARA
                    </label>
                    <input
                      type="date"
                      id="booking-date"
                      name="event_date"
                      className="w-full rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      value={form.event_date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-dancer-count"
                    >
                      JUMLAH PENARI DIBUTUHKAN
                    </label>
                    <input
                      type="number"
                      id="booking-dancer-count"
                      name="dancer_count"
                      className="w-full rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 placeholder:text-[#9ca3af] focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      placeholder="Contoh: 5"
                      min="1"
                      value={form.dancer_count}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-event-type"
                    >
                      JENIS KEGIATAN
                    </label>
                    <div className="relative w-full">
                      <select
                        id="booking-event-type"
                        name="event_type"
                        className="w-full cursor-pointer appearance-none rounded-[8px] border border-[#d1d5db] bg-white/95 py-[14px] pr-11 pl-4 font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                        value={form.event_type}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>
                          Pilih jenis kegiatan
                        </option>
                        {eventTypes.map((opt) => (
                          <option key={opt.id || opt.slug} value={opt.title}>
                            {opt.option_label || opt.title}
                          </option>
                        ))}
                      </select>
                      <img
                        className="pointer-events-none absolute top-1/2 right-4 h-[9px] w-[14px] -translate-y-1/2"
                        src="/assets/icon-select-arrow.svg"
                        alt=""
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="col-span-full flex flex-col gap-2 text-left">
                    <label
                      className="font-sans text-[13px] font-bold tracking-[0.5px] text-burgundy-deep uppercase"
                      htmlFor="booking-notes"
                    >
                      CATATAN TAMBAHAN
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      className="min-h-[100px] w-full resize-y rounded-[8px] border border-[#d1d5db] bg-white/95 px-4 py-[14px] font-sans text-[15px] text-[#1f2937] shadow-[0_1px_2px_rgb(0_0_0/5%)] transition-all duration-200 placeholder:text-[#9ca3af] focus:border-gold-warm focus:shadow-[0_0_0_3px_rgb(197_160_89/20%)] focus:outline-none"
                      rows="4"
                      placeholder="Tulis catatan tambahan (jika ada)..."
                      value={form.notes}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mt-9 flex justify-center">
                  <button
                    type="submit"
                    id="booking-submit-btn"
                    disabled={isSubmitting}
                    className="cursor-pointer rounded-[8px] border-0 bg-burgundy-deep px-16 py-[18px] font-sans text-[16px] font-bold tracking-[3px] text-white uppercase shadow-[0_10px_20px_rgb(74_4_4/20%)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-burgundy-soft hover:shadow-[0_14px_28px_rgb(74_4_4/30%)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 max-[768px]:w-full max-[768px]:px-6 max-[768px]:py-4 max-[768px]:text-[14px] max-[768px]:tracking-[2px]"
                  >
                    {isSubmitting ? "MENGIRIM..." : "KIRIM PERMINTAAN BOOKING"}
                  </button>
                </div>

                {alert.message && (
                  <div
                    id="booking-alert"
                    role="alert"
                    aria-live="polite"
                    className={`mt-5 rounded-[6px] border px-4 py-3 text-center font-sans text-[15px] transition-all duration-300 ${
                      alert.type === "success"
                        ? "border-[#a7f3d0] bg-[#ecfdf5] text-[#065f46]"
                        : "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
                    }`}
                  >
                    {alert.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* BookingEventTypes */}
        <section
          aria-labelledby="event-types-title"
          className="bg-white/40 pt-20 pb-[100px] text-center max-[768px]:pt-16 max-[768px]:pb-[72px]"
        >
          <div className="page-container">
            <div className="mb-12 flex items-center justify-center gap-4 max-[768px]:gap-[10px]">
              <span className="text-[28px] text-gold-warm max-[768px]:text-[20px]" aria-hidden="true">
                ✦
              </span>
              <h2
                id="event-types-title"
                className="m-0 font-serif text-[clamp(26px,4vw,36px)] font-bold tracking-[1.5px] text-burgundy-deep"
              >
                Jenis Acara yang Dilayani
              </h2>
              <span className="text-[28px] text-gold-warm max-[768px]:text-[20px]" aria-hidden="true">
                ✦
              </span>
            </div>

            <div className="mx-auto flex max-w-[1152px] flex-wrap justify-center gap-7 max-[768px]:gap-5">
              {cardEventTypes.map((eventType) => (
                <article
                  key={eventType.id || eventType.slug}
                  className="group flex min-w-[280px] max-w-[360px] flex-[0_1_calc(33.333%-20px)] flex-col items-center rounded-[16px] border border-gold-warm/25 bg-white px-6 py-9 text-center shadow-[0_2px_8px_rgb(0_0_0/3%)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-warm/50 hover:shadow-[0_14px_28px_rgb(74_4_4/8%)] max-[768px]:max-w-full max-[768px]:flex-[1_1_100%]"
                >
                  <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#f9f5eb] transition-transform duration-300 group-hover:scale-108">
                    <img
                      src={eventType.icon_url || "/assets/icon-event-festival.svg"}
                      alt=""
                      width="40"
                      height="40"
                    />
                  </div>
                  <h3 className="m-0 mb-[10px] font-serif text-[20px] font-bold text-burgundy-deep">
                    {eventType.title}
                  </h3>
                  <p className="m-0 font-sans text-[14px] leading-[1.65] text-[#6b7280]">
                    {eventType.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <BookingFooter />
    </div>
  );
}
