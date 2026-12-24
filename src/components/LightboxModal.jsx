import { useEffect } from "react";

/**
 * Accessible modal lightbox for inspecting gallery photographs.
 */
export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#280206]/90 p-6 backdrop-blur-[8px]"
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau Foto"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        className="absolute top-5 right-7 z-[1010] cursor-pointer border-0 bg-transparent text-[40px] leading-none text-white transition-all duration-200 hover:scale-115 hover:text-gold-pale"
        type="button"
        aria-label="Tutup pratinjau foto"
        onClick={onClose}
      >
        &times;
      </button>

      <div className="relative flex w-full max-w-[900px] flex-col gap-4 rounded border border-gold-dark/20 bg-cream p-4 shadow-[0_24px_64px_rgb(0_0_0/50%)]">
        <img
          className="max-h-[70vh] w-full rounded-[2px] bg-black object-contain"
          src={item.image_url || item.image}
          alt={item.image_alt || item.alt}
        />
        <div className="px-3 py-2">
          <p className="m-0 mb-1 font-sans text-[13px] font-semibold text-gold-dark uppercase">
            {item.eyebrow}
          </p>
          <h3 className="m-0 font-serif text-[22px] text-burgundy">{item.title}</h3>
        </div>
      </div>
    </div>
  );
}
