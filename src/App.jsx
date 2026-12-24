import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import GalleryPage from "./pages/GalleryPage";
import BookingPage from "./pages/BookingPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";

const PAGE_TITLES = {
  "/": "Mustika Amarta — Pelestari Budaya Nusantara",
  "/profile": "Profil — Mustika Amarta",
  "/gallery": "Gallery — Mustika Amarta",
  "/booking": "Booking — Mustika Amarta",
  "/login": "Login — Mustika Amarta",
  "/admin": "Admin Dashboard — Mustika Amarta"
};

/**
 * Synchronizes document title and scroll position on route or hash navigation.
 */
function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES["/"];

    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile.html" element={<Navigate to="/profile" replace />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery.html" element={<Navigate to="/gallery" replace />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booking.html" element={<Navigate to="/booking" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
