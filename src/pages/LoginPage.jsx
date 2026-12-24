import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

/**
 * Authentication page for Admin and standard user login/registration.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { user, loading, login, register } = useAuth();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!loading && user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/"} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const signedInUser =
        mode === "login"
          ? await login(email, password)
          : await register(name, email, password);

      navigate(signedInUser.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-cream">
      <div
        className="profile-pattern-bg pointer-events-none fixed inset-0 z-0 opacity-5"
        aria-hidden="true"
      />

      <Navbar />

      <main className="relative z-[1] flex flex-1 items-center justify-center px-5 py-16">
        <div className="w-full max-w-[460px] rounded-[20px] border border-gold-warm/35 bg-white/90 p-10 shadow-[0_20px_40px_rgb(65_0_7/8%)] backdrop-blur-[8px] max-[680px]:p-6">
          <p className="m-0 mb-2 text-center font-sans text-[12px] font-bold tracking-[2.4px] text-gold-dark uppercase">
            PORTAL SANGGAR
          </p>
          <h1 className="m-0 mb-2 text-center font-serif text-[30px] font-bold text-burgundy">
            {mode === "login" ? "Masuk ke Akun" : "Daftar Akun Baru"}
          </h1>
          <p className="m-0 mb-7 text-center font-sans text-[14px] text-muted">
            {mode === "login"
              ? "Masuk sebagai Admin untuk mengelola konten website, pendaftaran, dan booking."
              : "Buat akun anggota untuk akses layanan sanggar."}
          </p>

          <div className="mb-6 grid grid-cols-2 rounded-[8px] border border-gold-warm/30 bg-cream-deep p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`cursor-pointer rounded-[6px] border-0 py-2 font-sans text-[13px] font-bold transition-colors ${
                mode === "login"
                  ? "bg-burgundy text-white"
                  : "bg-transparent text-ink hover:text-burgundy"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`cursor-pointer rounded-[6px] border-0 py-2 font-sans text-[13px] font-bold transition-colors ${
                mode === "register"
                  ? "bg-burgundy text-white"
                  : "bg-transparent text-ink hover:text-burgundy"
              }`}
            >
              Daftar Akun
            </button>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {mode === "register" && (
              <label className="flex flex-col gap-1.5">
                <span className="font-sans text-[12px] font-bold tracking-[0.5px] text-burgundy uppercase">
                  Nama Lengkap
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  className="rounded-[8px] border border-[#d1d5db] bg-white px-4 py-3 font-sans text-[14px] text-[#1f2937] focus:border-gold-warm focus:outline-none"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-[12px] font-bold tracking-[0.5px] text-burgundy uppercase">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@mustikaamarta.com"
                autoComplete="email"
                className="rounded-[8px] border border-[#d1d5db] bg-white px-4 py-3 font-sans text-[14px] text-[#1f2937] focus:border-gold-warm focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-[12px] font-bold tracking-[0.5px] text-burgundy uppercase">
                Password
              </span>
              <input
                type="password"
                required
                minLength={mode === "register" ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className="rounded-[8px] border border-[#d1d5db] bg-white px-4 py-3 font-sans text-[14px] text-[#1f2937] focus:border-gold-warm focus:outline-none"
              />
            </label>

            {error && (
              <div
                role="alert"
                className="rounded-[6px] border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 text-[13px] text-[#991b1b]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 cursor-pointer rounded-[8px] border-0 bg-burgundy py-3.5 font-sans text-[14px] font-bold tracking-[1.5px] text-white uppercase transition-colors hover:bg-burgundy-soft disabled:cursor-wait disabled:opacity-65"
            >
              {submitting ? "Memproses..." : mode === "login" ? "Masuk" : "Buat Akun"}
            </button>
          </form>
        </div>
      </main>

      <Footer variant="home" />
    </div>
  );
}
