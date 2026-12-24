import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useContent } from "../context/ContentContext";

const REGISTRATION_STATUSES = ["pending", "contacted", "approved", "rejected"];
const BOOKING_STATUSES = ["pending", "confirmed", "completed", "cancelled"];

const RESOURCE_TABS = [
  {
    key: "programs",
    label: "Program (Home)",
    titleField: "title",
    fields: [
      { name: "title", label: "Judul Program", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea", required: true },
      { name: "image_url", label: "URL Gambar", type: "text", required: true },
      { name: "image_alt", label: "Alt Gambar", type: "text" },
      { name: "price_label", label: "Label Harga (opsional)", type: "text" },
      { name: "cta_href", label: "Link CTA", type: "text" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  },
  {
    key: "dances",
    label: "Koleksi Tari",
    titleField: "title",
    fields: [
      { name: "title", label: "Judul Tari", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea", required: true },
      { name: "image_url", label: "URL Gambar", type: "text", required: true },
      { name: "image_alt", label: "Alt Gambar", type: "text" },
      { name: "action_label", label: "Label Tombol", type: "text" },
      { name: "action_href", label: "Link Tombol", type: "text" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  },
  {
    key: "instruments",
    label: "Musik Tradisional",
    titleField: "title",
    fields: [
      { name: "title", label: "Nama Instrumen", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea", required: true },
      { name: "image_url", label: "URL Gambar", type: "text", required: true },
      { name: "image_alt", label: "Alt Gambar", type: "text" },
      { name: "features", label: "Fitur (pisahkan dengan koma)", type: "csv" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  },
  {
    key: "instructors",
    label: "Pengajar",
    titleField: "name",
    fields: [
      { name: "name", label: "Nama Pengajar", type: "text", required: true },
      { name: "role", label: "Jabatan / Peran", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text" },
      { name: "image_url", label: "URL Foto", type: "text", required: true },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  },
  {
    key: "gallery",
    label: "Galeri Foto",
    titleField: "title",
    fields: [
      { name: "eyebrow", label: "Kategori / Tahun", type: "text", required: true },
      { name: "title", label: "Judul Foto", type: "text", required: true },
      { name: "slug", label: "Slug", type: "text" },
      { name: "image_url", label: "URL Foto", type: "text", required: true },
      { name: "image_alt", label: "Alt Foto", type: "text" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  },
  {
    key: "event-types",
    label: "Jenis Acara",
    titleField: "title",
    fields: [
      { name: "title", label: "Judul Acara", type: "text", required: true },
      { name: "option_label", label: "Label di Dropdown", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "icon_url", label: "URL Ikon", type: "text" },
      { name: "show_card", label: "Tampilkan Kartu", type: "checkbox" },
      { name: "sort_order", label: "Urutan", type: "number" },
      { name: "is_active", label: "Aktif", type: "checkbox" }
    ]
  }
];

function createEmptyForm(fields) {
  const obj = {};
  for (const field of fields) {
    if (field.type === "checkbox") obj[field.name] = true;
    else if (field.type === "number") obj[field.name] = 0;
    else obj[field.name] = "";
  }
  return obj;
}

/**
 * Admin Dashboard for managing registrations, bookings, page sections, and dynamic content tables.
 */
export default function AdminPage() {
  const { user, loading: authLoading, isAdmin, logout } = useAuth();
  const { refreshContent } = useContent();

  const [activeTab, setActiveTab] = useState("registrations");
  const [stats, setStats] = useState({});
  const [registrations, setRegistrations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [sections, setSections] = useState([]);
  const [resourceItems, setResourceItems] = useState([]);
  const [editingResourceId, setEditingResourceId] = useState(null);
  const [resourceForm, setResourceForm] = useState({});
  const [editingSectionKey, setEditingSectionKey] = useState(null);
  const [sectionForm, setSectionForm] = useState({});
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const currentResourceConfig = RESOURCE_TABS.find((t) => t.key === activeTab);

  const loadOverview = useCallback(async () => {
    const response = await fetch("/api/admin/overview", { credentials: "include" });
    if (!response.ok) return;
    const data = await response.json();
    setStats(data.stats || {});
    setRegistrations(data.registrations || []);
    setBookings(data.bookings || []);
    setSections(data.sections || []);
  }, []);

  const loadResource = useCallback(async (resourceKey) => {
    const response = await fetch(`/api/admin/resources/${resourceKey}`, {
      credentials: "include"
    });
    if (!response.ok) return;
    const data = await response.json();
    setResourceItems(data.items || []);
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadOverview();
    }
  }, [isAdmin, loadOverview]);

  useEffect(() => {
    if (!isAdmin || !currentResourceConfig) return;
    setEditingResourceId(null);
    setResourceForm(createEmptyForm(currentResourceConfig.fields));
    loadResource(currentResourceConfig.key);
  }, [isAdmin, currentResourceConfig, loadResource]);

  if (!authLoading && !user) {
    return <Navigate to="/login" replace />;
  }

  if (!authLoading && !isAdmin) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <main className="page-container py-20 text-center">
          <h1 className="font-serif text-[32px] text-burgundy">Akses Ditolak</h1>
          <p className="mt-3 text-ink">
            Akun Anda ({user.email}) memiliki role <strong>{user.role}</strong>. Halaman ini khusus
            untuk <strong>admin</strong>.
          </p>
        </main>
      </div>
    );
  }

  function showMessage(type, text) {
    setFeedback({ type, text });
  }

  async function handleRegistrationStatus(id, status) {
    const response = await fetch(`/api/admin/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status })
    });
    if (response.ok) {
      await loadOverview();
      showMessage("success", "Status pendaftaran diperbarui.");
    }
  }

  async function handleDeleteRegistration(id) {
    const response = await fetch(`/api/admin/registrations/${id}`, {
      method: "DELETE",
      credentials: "include"
    });
    if (response.ok) {
      await loadOverview();
      showMessage("success", "Data pendaftaran dihapus.");
    }
  }

  async function handleBookingStatus(id, status) {
    const response = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status })
    });
    if (response.ok) {
      await loadOverview();
      showMessage("success", "Status booking diperbarui.");
    }
  }

  async function handleDeleteBooking(id) {
    const response = await fetch(`/api/admin/bookings/${id}`, {
      method: "DELETE",
      credentials: "include"
    });
    if (response.ok) {
      await loadOverview();
      showMessage("success", "Data booking dihapus.");
    }
  }

  function startEditSection(section) {
    setEditingSectionKey(section.key);
    setSectionForm({
      eyebrow: section.eyebrow || "",
      title: section.title || "",
      subtitle: section.subtitle || "",
      body: section.body || "",
      quote: section.quote || "",
      image_url: section.image_url || "",
      image_alt: section.image_alt || "",
      cta_primary_label: section.cta_primary_label || "",
      cta_primary_href: section.cta_primary_href || "",
      cta_secondary_label: section.cta_secondary_label || "",
      cta_secondary_href: section.cta_secondary_href || "",
      meta: section.meta || {}
    });
  }

  async function handleSaveSection(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/sections/${editingSectionKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(sectionForm)
      });
      const data = await response.json();
      if (!response.ok) {
        showMessage("error", data.message || "Gagal menyimpan section.");
        return;
      }
      setEditingSectionKey(null);
      await Promise.all([loadOverview(), refreshContent()]);
      showMessage("success", "Section halaman diperbarui.");
    } finally {
      setBusy(false);
    }
  }

  function startEditResource(item) {
    setEditingResourceId(item.id);
    const next = {};
    for (const field of currentResourceConfig.fields) {
      if (field.type === "csv") {
        next[field.name] = Array.isArray(item[field.name]) ? item[field.name].join(", ") : "";
      } else if (field.type === "checkbox") {
        next[field.name] = Boolean(item[field.name]);
      } else {
        next[field.name] = item[field.name] ?? "";
      }
    }
    setResourceForm(next);
  }

  async function handleSaveResource(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const payload = { ...resourceForm };
      for (const field of currentResourceConfig.fields) {
        if (field.type === "csv") {
          payload[field.name] = String(payload[field.name] || "")
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean);
        } else if (field.type === "number") {
          payload[field.name] = Number(payload[field.name] || 0);
        }
      }

      const url = editingResourceId
        ? `/api/admin/resources/${currentResourceConfig.key}/${editingResourceId}`
        : `/api/admin/resources/${currentResourceConfig.key}`;

      const response = await fetch(url, {
        method: editingResourceId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) {
        showMessage("error", data.message || "Gagal menyimpan data.");
        return;
      }

      setEditingResourceId(null);
      setResourceForm(createEmptyForm(currentResourceConfig.fields));
      await Promise.all([loadResource(currentResourceConfig.key), loadOverview(), refreshContent()]);
      showMessage("success", "Konten berhasil disimpan ke PostgreSQL.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteResource(id) {
    const response = await fetch(`/api/admin/resources/${currentResourceConfig.key}/${id}`, {
      method: "DELETE",
      credentials: "include"
    });
    if (response.ok) {
      await Promise.all([loadResource(currentResourceConfig.key), loadOverview(), refreshContent()]);
      showMessage("success", "Item berhasil dihapus.");
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-16">
      <Navbar />

      <main className="page-container pt-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gold-dark/20 pb-6">
          <div>
            <p className="m-0 font-sans text-[12px] font-bold tracking-[2px] text-gold-dark uppercase">
              ADMIN DASHBOARD • POSTGRESQL
            </p>
            <h1 className="m-0 mt-1 font-serif text-[34px] font-bold text-burgundy">
              Kelola Mustika Amarta
            </h1>
            {user && (
              <p className="m-0 mt-1 text-[14px] text-muted">
                Masuk sebagai <strong>{user.name}</strong> ({user.email}) — role{" "}
                <span className="rounded bg-burgundy px-2 py-0.5 text-[11px] font-bold text-white uppercase">
                  {user.role}
                </span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={logout}
            className="cursor-pointer rounded-[6px] border border-burgundy bg-transparent px-5 py-2.5 font-sans text-[13px] font-bold text-burgundy uppercase transition-colors hover:bg-burgundy hover:text-white"
          >
            Logout
          </button>
        </div>

        {/* Overview Stats */}
        <div className="mb-8 grid grid-cols-5 gap-4 max-[900px]:grid-cols-2">
          {[
            { label: "Pendaftaran", value: stats.registrations ?? 0 },
            { label: "Booking", value: stats.bookings ?? 0 },
            { label: "Program", value: stats.programs ?? 0 },
            { label: "Galeri", value: stats.gallery ?? 0 },
            { label: "Pengajar", value: stats.instructors ?? 0 }
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[10px] border border-gold-dark/15 bg-white p-4 shadow-[0_2px_10px_rgb(65_0_7/4%)]"
            >
              <p className="m-0 text-[12px] font-bold tracking-[0.8px] text-gold-dark uppercase">
                {stat.label}
              </p>
              <p className="m-0 mt-1 font-serif text-[28px] font-bold text-burgundy">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {feedback.text && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between rounded-[8px] border px-4 py-3 text-[14px] ${
              feedback.type === "success"
                ? "border-[#a7f3d0] bg-[#ecfdf5] text-[#065f46]"
                : "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback({ type: "", text: "" })}
              className="cursor-pointer border-0 bg-transparent font-bold text-current"
            >
              ×
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {[
            { key: "registrations", label: "Pendaftaran Anggota" },
            { key: "bookings", label: "Booking Pertunjukan" },
            { key: "sections", label: "Teks & Hero Halaman" },
            ...RESOURCE_TABS.map((t) => ({ key: t.key, label: t.label }))
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`cursor-pointer rounded-[6px] border px-4 py-2 font-sans text-[13px] font-bold transition-colors ${
                activeTab === tab.key
                  ? "border-burgundy bg-burgundy text-white"
                  : "border-gold-dark/25 bg-white text-ink hover:border-burgundy hover:text-burgundy"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab: Registrations */}
        {activeTab === "registrations" && (
          <section className="overflow-x-auto rounded-[12px] border border-gold-dark/15 bg-white p-6">
            <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
              Daftar Pendaftaran Anggota
            </h2>
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-gold-dark/20 text-[12px] text-gold-dark uppercase">
                  <th className="py-3 pr-4">Nama</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Tanggal</th>
                  <th className="py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg.id} className="border-b border-gold-dark/10">
                    <td className="py-3 pr-4 font-semibold text-burgundy">{reg.name}</td>
                    <td className="py-3 pr-4">{reg.email}</td>
                    <td className="py-3 pr-4">
                      <select
                        value={reg.status}
                        onChange={(e) => handleRegistrationStatus(reg.id, e.target.value)}
                        className="rounded border border-[#d1d5db] bg-white px-2 py-1 text-[13px]"
                      >
                        {REGISTRATION_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pr-4 text-muted">
                      {new Date(reg.created_at).toLocaleDateString("id-ID")}
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => handleDeleteRegistration(reg.id)}
                        className="cursor-pointer rounded border border-[#fecaca] bg-[#fef2f2] px-3 py-1 text-[12px] font-bold text-[#991b1b]"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {registrations.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-muted">
                      Belum ada pendaftaran masuk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        )}

        {/* Tab: Bookings */}
        {activeTab === "bookings" && (
          <section className="overflow-x-auto rounded-[12px] border border-gold-dark/15 bg-white p-6">
            <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
              Daftar Permintaan Booking
            </h2>
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-gold-dark/20 text-[12px] text-gold-dark uppercase">
                  <th className="py-3 pr-4">Pemesan</th>
                  <th className="py-3 pr-4">WhatsApp</th>
                  <th className="py-3 pr-4">Acara &amp; Lokasi</th>
                  <th className="py-3 pr-4">Tanggal</th>
                  <th className="py-3 pr-4">Penari</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-gold-dark/10 align-top">
                    <td className="py-3 pr-4 font-semibold text-burgundy">{b.name}</td>
                    <td className="py-3 pr-4">{b.phone}</td>
                    <td className="py-3 pr-4">
                      <div className="font-semibold">{b.event_type}</div>
                      <div className="text-[12px] text-muted">{b.location}</div>
                      {b.notes && <div className="mt-1 text-[12px] italic text-ink">{b.notes}</div>}
                    </td>
                    <td className="py-3 pr-4">{b.event_date}</td>
                    <td className="py-3 pr-4">{b.dancer_count ?? "-"}</td>
                    <td className="py-3 pr-4">
                      <select
                        value={b.status}
                        onChange={(e) => handleBookingStatus(b.id, e.target.value)}
                        className="rounded border border-[#d1d5db] bg-white px-2 py-1 text-[13px]"
                      >
                        {BOOKING_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => handleDeleteBooking(b.id)}
                        className="cursor-pointer rounded border border-[#fecaca] bg-[#fef2f2] px-3 py-1 text-[12px] font-bold text-[#991b1b]"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan="7" className="py-6 text-center text-muted">
                      Belum ada permintaan booking masuk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </section>
        )}

        {/* Tab: Site Sections */}
        {activeTab === "sections" && (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 max-[900px]:grid-cols-1">
            <section className="rounded-[12px] border border-gold-dark/15 bg-white p-6">
              <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
                Section Halaman
              </h2>
              <div className="flex flex-col gap-3">
                {sections.map((sec) => (
                  <div
                    key={sec.key}
                    className="flex items-center justify-between gap-4 rounded-[8px] border border-gold-dark/15 bg-cream p-4"
                  >
                    <div>
                      <p className="m-0 text-[11px] font-bold tracking-[1px] text-gold-dark uppercase">
                        {sec.key}
                      </p>
                      <p className="m-0 mt-1 font-serif text-[16px] font-semibold text-burgundy">
                        {sec.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startEditSection(sec)}
                      className="cursor-pointer rounded border border-burgundy bg-transparent px-3 py-1.5 text-[12px] font-bold text-burgundy hover:bg-burgundy hover:text-white"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[12px] border border-gold-dark/15 bg-white p-6">
              <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
                {editingSectionKey ? `Edit Section: ${editingSectionKey}` : "Pilih Section untuk Diedit"}
              </h2>
              {editingSectionKey ? (
                <form className="flex flex-col gap-3" onSubmit={handleSaveSection}>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    Eyebrow
                    <input
                      type="text"
                      value={sectionForm.eyebrow}
                      onChange={(e) => setSectionForm((p) => ({ ...p, eyebrow: e.target.value }))}
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    Judul *
                    <input
                      type="text"
                      required
                      value={sectionForm.title}
                      onChange={(e) => setSectionForm((p) => ({ ...p, title: e.target.value }))}
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    Deskripsi / Body
                    <textarea
                      rows="3"
                      value={sectionForm.body}
                      onChange={(e) => setSectionForm((p) => ({ ...p, body: e.target.value }))}
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    Kutipan (Quote)
                    <textarea
                      rows="2"
                      value={sectionForm.quote}
                      onChange={(e) => setSectionForm((p) => ({ ...p, quote: e.target.value }))}
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    URL Gambar
                    <input
                      type="text"
                      value={sectionForm.image_url}
                      onChange={(e) => setSectionForm((p) => ({ ...p, image_url: e.target.value }))}
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-semibold">
                    Label CTA Utama
                    <input
                      type="text"
                      value={sectionForm.cta_primary_label}
                      onChange={(e) =>
                        setSectionForm((p) => ({ ...p, cta_primary_label: e.target.value }))
                      }
                      className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                    />
                  </label>
                  <div className="mt-2 flex gap-3">
                    <button
                      type="submit"
                      disabled={busy}
                      className="cursor-pointer rounded bg-burgundy px-5 py-2.5 text-[13px] font-bold text-white uppercase"
                    >
                      {busy ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingSectionKey(null)}
                      className="cursor-pointer rounded border border-[#d1d5db] bg-transparent px-4 py-2.5 text-[13px] font-bold text-ink"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-[14px] text-muted">
                  Klik tombol Edit pada daftar section di sebelah kiri untuk memperbarui teks atau
                  gambar halaman secara langsung.
                </p>
              )}
            </section>
          </div>
        )}

        {/* Tab: Dynamic Resource Tables */}
        {currentResourceConfig && (
          <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-6 max-[900px]:grid-cols-1">
            <section className="rounded-[12px] border border-gold-dark/15 bg-white p-6">
              <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
                Daftar {currentResourceConfig.label}
              </h2>
              <div className="flex flex-col gap-3">
                {resourceItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-[8px] border border-gold-dark/15 bg-cream p-4"
                  >
                    <div className="flex items-center gap-3">
                      {(item.image_url || item.icon_url) && (
                        <img
                          src={item.image_url || item.icon_url}
                          alt=""
                          className="h-12 w-12 rounded object-cover"
                        />
                      )}
                      <div>
                        <p className="m-0 font-serif text-[16px] font-bold text-burgundy">
                          {item[currentResourceConfig.titleField]}
                        </p>
                        <p className="m-0 text-[12px] text-muted">
                          slug: {item.slug} • urutan: {item.sort_order} •{" "}
                          {item.is_active ? "Aktif" : "Nonaktif"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => startEditResource(item)}
                        className="cursor-pointer rounded border border-burgundy bg-transparent px-3 py-1.5 text-[12px] font-bold text-burgundy hover:bg-burgundy hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteResource(item.id)}
                        className="cursor-pointer rounded border border-[#fecaca] bg-[#fef2f2] px-3 py-1.5 text-[12px] font-bold text-[#991b1b]"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
                {resourceItems.length === 0 && (
                  <p className="text-[14px] text-muted">Belum ada data pada tabel ini.</p>
                )}
              </div>
            </section>

            <section className="rounded-[12px] border border-gold-dark/15 bg-white p-6">
              <h2 className="m-0 mb-4 font-serif text-[22px] text-burgundy">
                {editingResourceId ? "Edit Item" : `Tambah ${currentResourceConfig.label}`}
              </h2>
              <form className="flex flex-col gap-3" onSubmit={handleSaveResource}>
                {currentResourceConfig.fields.map((field) => {
                  if (field.type === "checkbox") {
                    return (
                      <label key={field.name} className="flex items-center gap-2 text-[13px] font-semibold">
                        <input
                          type="checkbox"
                          checked={Boolean(resourceForm[field.name])}
                          onChange={(e) =>
                            setResourceForm((p) => ({ ...p, [field.name]: e.target.checked }))
                          }
                        />
                        {field.label}
                      </label>
                    );
                  }

                  if (field.type === "textarea") {
                    return (
                      <label key={field.name} className="flex flex-col gap-1 text-[13px] font-semibold">
                        {field.label}
                        <textarea
                          rows="3"
                          required={field.required}
                          value={resourceForm[field.name] ?? ""}
                          onChange={(e) =>
                            setResourceForm((p) => ({ ...p, [field.name]: e.target.value }))
                          }
                          className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                        />
                      </label>
                    );
                  }

                  return (
                    <label key={field.name} className="flex flex-col gap-1 text-[13px] font-semibold">
                      {field.label}
                      <input
                        type={field.type === "number" ? "number" : "text"}
                        required={field.required}
                        value={resourceForm[field.name] ?? ""}
                        onChange={(e) =>
                          setResourceForm((p) => ({ ...p, [field.name]: e.target.value }))
                        }
                        className="rounded border border-[#d1d5db] px-3 py-2 text-[14px]"
                      />
                    </label>
                  );
                })}

                <div className="mt-2 flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="cursor-pointer rounded bg-burgundy px-5 py-2.5 text-[13px] font-bold text-white uppercase"
                  >
                    {busy ? "Menyimpan..." : editingResourceId ? "Update Item" : "Tambah Item"}
                  </button>
                  {editingResourceId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingResourceId(null);
                        setResourceForm(createEmptyForm(currentResourceConfig.fields));
                      }}
                      className="cursor-pointer rounded border border-[#d1d5db] bg-transparent px-4 py-2.5 text-[13px] font-bold text-ink"
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
