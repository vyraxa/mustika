import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/profile", label: "Profile" },
  { to: "/gallery", label: "Gallery" },
  { to: "/booking", label: "Booking" }
];

/**
 * Sticky responsive site header with desktop links, role-aware Admin/Login link, and mobile dropdown menu.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const { user, isAdmin, logout } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const isBookingPage = location.pathname === "/booking";
  const ctaTarget = isBookingPage ? "/booking#booking-form-section" : "/booking";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-10 h-[73px] max-[900px]:h-[68px] border-b border-[#ca8a04]/20 bg-[#fff7ed]/95 backdrop-blur-[6px]"
      role="banner"
    >
      <div className="page-container flex h-full items-center justify-between">
        <Link
          className="inline-flex min-w-[248px] max-[900px]:min-w-0 items-center gap-3 max-[680px]:gap-[9px] font-serif text-[20px] max-[680px]:text-[17px] font-bold tracking-[-0.5px] text-burgundy-brand no-underline"
          to="/"
          aria-label="Mustika Amarta, beranda"
        >
          <img
            className="h-[40px] w-[47px] max-[680px]:h-[36px] max-[680px]:w-[39px] object-contain"
            src="/assets/brand-logo.svg"
            alt=""
            width="47"
            height="40"
          />
          <span>Mustika Amarta</span>
        </Link>

        <button
          className="hidden max-[680px]:inline-flex h-[44px] w-[44px] flex-col items-center justify-center gap-[5px] border border-gold-dark/25 bg-transparent cursor-pointer"
          type="button"
          aria-label="Buka navigasi"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span
            className={`h-[2px] w-[19px] bg-burgundy transition-all duration-150 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-[19px] bg-burgundy transition-opacity duration-150 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-[19px] bg-burgundy transition-all duration-150 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>

        <nav
          id="primary-navigation"
          aria-label="Navigasi utama"
          className={`flex h-full items-center gap-7 max-[900px]:gap-4 max-[680px]:absolute max-[680px]:top-full max-[680px]:right-0 max-[680px]:left-0 max-[680px]:h-auto max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-0 max-[680px]:border-b max-[680px]:border-[#ca8a04]/20 max-[680px]:bg-[#fff7ed]/98 max-[680px]:px-5 max-[680px]:pt-2 max-[680px]:pb-[18px] max-[680px]:shadow-[0_14px_20px_rgb(65_0_7/10%)] ${
            menuOpen ? "max-[680px]:flex" : "max-[680px]:hidden"
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex h-full max-[680px]:h-auto max-[680px]:min-h-[48px] items-center border-b-2 text-[14px] no-underline transition-colors duration-150 ${
                  isActive
                    ? "border-[#ca8a04] max-[680px]:border-gold-dark/25 font-bold text-[#7f1d1d]"
                    : "border-transparent max-[680px]:border-gold-dark/12 text-[#57534e] hover:border-[#ca8a04] hover:text-[#7f1d1d]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {isAdmin ? (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `inline-flex h-full max-[680px]:h-auto max-[680px]:min-h-[48px] items-center border-b-2 text-[14px] no-underline transition-colors duration-150 ${
                  isActive
                    ? "border-[#ca8a04] max-[680px]:border-gold-dark/25 font-bold text-[#7f1d1d]"
                    : "border-transparent max-[680px]:border-gold-dark/12 font-semibold text-gold-dark hover:border-[#ca8a04] hover:text-[#7f1d1d]"
                }`
              }
            >
              Admin
            </NavLink>
          ) : user ? (
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-full max-[680px]:h-auto max-[680px]:min-h-[48px] cursor-pointer items-center border-0 border-b-2 border-transparent bg-transparent p-0 text-left text-[14px] text-[#57534e] transition-colors duration-150 hover:text-[#7f1d1d]"
            >
              Logout ({user.name.split(" ")[0]})
            </button>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `inline-flex h-full max-[680px]:h-auto max-[680px]:min-h-[48px] items-center border-b-2 text-[14px] no-underline transition-colors duration-150 ${
                  isActive
                    ? "border-[#ca8a04] max-[680px]:border-gold-dark/25 font-bold text-[#7f1d1d]"
                    : "border-transparent max-[680px]:border-gold-dark/12 text-[#57534e] hover:border-[#ca8a04] hover:text-[#7f1d1d]"
                }`
              }
            >
              Login
            </NavLink>
          )}

          <Link
            className="inline-flex min-h-[40px] items-center justify-center bg-burgundy px-6 py-2 text-[12px] font-bold tracking-[1.2px] text-white uppercase no-underline transition-colors duration-150 hover:bg-[#7b101d] max-[680px]:mt-[14px]"
            to={ctaTarget}
          >
            Daftar
          </Link>
        </nav>
      </div>
    </header>
  );
}
