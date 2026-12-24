/**
 * Decorative centered divider with gold fade lines and optional star or SVG emblem.
 */
export default function OrnamentDivider({ variant = "svg" }) {
  return (
    <div className="mx-auto flex w-[192px] items-center justify-center gap-2" aria-hidden="true">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold-dark" />
      {variant === "star" ? (
        <span className="inline-flex items-center justify-center bg-cream px-[10px] text-[14px] leading-none text-gold-dark">
          ✦
        </span>
      ) : (
        <span className="flex shrink-0 items-center justify-center">
          <img
            className="block h-[18px] w-[32px]"
            src="/assets/divider-ornament.svg"
            alt=""
            width="32"
            height="18"
          />
        </span>
      )}
      <span className="h-[1px] flex-1 bg-gradient-to-r from-gold-dark to-transparent" />
    </div>
  );
}
