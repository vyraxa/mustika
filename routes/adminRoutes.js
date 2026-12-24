const express = require("express");
const { RESOURCE_CONFIG } = require("../db/repository");
const { requireAdmin } = require("../middleware/auth");

const VALID_REGISTRATION_STATUSES = new Set(["pending", "contacted", "approved", "rejected"]);
const VALID_BOOKING_STATUSES = new Set(["pending", "confirmed", "completed", "cancelled"]);

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

function asTrimmedString(value, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function asOptionalString(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function parseIntId(rawId) {
  const id = Number.parseInt(rawId, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function normalizeResourcePayload(resourceKey, body) {
  const titleOrName = asTrimmedString(body.title || body.name);
  const slug = slugify(body.slug || titleOrName);
  const sortOrder = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0;
  const isActive = body.is_active === undefined ? true : Boolean(body.is_active);

  switch (resourceKey) {
    case "programs": {
      const title = asTrimmedString(body.title);
      const description = asTrimmedString(body.description);
      const imageUrl = asTrimmedString(body.image_url);
      if (!title || !description || !imageUrl) {
        return { error: "Judul, deskripsi, dan URL gambar wajib diisi." };
      }
      return {
        data: {
          slug: slug || `program-${Date.now()}`,
          title,
          description,
          image_url: imageUrl,
          image_alt: asTrimmedString(body.image_alt, title),
          price_label: asOptionalString(body.price_label),
          cta_href: asOptionalString(body.cta_href),
          cta_aria_label: asOptionalString(body.cta_aria_label),
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    case "dances": {
      const title = asTrimmedString(body.title);
      const description = asTrimmedString(body.description);
      const imageUrl = asTrimmedString(body.image_url);
      if (!title || !description || !imageUrl) {
        return { error: "Judul tari, deskripsi, dan URL gambar wajib diisi." };
      }
      return {
        data: {
          slug: slug || `dance-${Date.now()}`,
          title,
          description,
          image_url: imageUrl,
          image_alt: asTrimmedString(body.image_alt, title),
          action_label: asTrimmedString(body.action_label, "PELAJARI FILOSOFI"),
          action_href: asTrimmedString(body.action_href, "/#booking"),
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    case "instruments": {
      const title = asTrimmedString(body.title);
      const description = asTrimmedString(body.description);
      const imageUrl = asTrimmedString(body.image_url);
      if (!title || !description || !imageUrl) {
        return { error: "Nama instrumen, deskripsi, dan URL gambar wajib diisi." };
      }
      let features = [];
      if (Array.isArray(body.features)) {
        features = body.features.map((f) => String(f).trim()).filter(Boolean);
      } else if (typeof body.features === "string") {
        features = body.features
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean);
      }
      return {
        data: {
          slug: slug || `instrument-${Date.now()}`,
          title,
          description,
          image_url: imageUrl,
          image_alt: asTrimmedString(body.image_alt, title),
          features_aria_label: asTrimmedString(body.features_aria_label, `Fitur ${title}`),
          features,
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    case "instructors": {
      const name = asTrimmedString(body.name);
      const role = asTrimmedString(body.role);
      const imageUrl = asTrimmedString(body.image_url);
      if (!name || !role || !imageUrl) {
        return { error: "Nama pengajar, jabatan, dan URL foto wajib diisi." };
      }
      return {
        data: {
          slug: slug || `instructor-${Date.now()}`,
          name,
          role,
          image_url: imageUrl,
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    case "gallery": {
      const eyebrow = asTrimmedString(body.eyebrow);
      const title = asTrimmedString(body.title);
      const imageUrl = asTrimmedString(body.image_url);
      if (!eyebrow || !title || !imageUrl) {
        return { error: "Label kategori, judul, dan URL gambar wajib diisi." };
      }
      return {
        data: {
          slug: slug || `gallery-${Date.now()}`,
          eyebrow,
          title,
          image_url: imageUrl,
          image_alt: asTrimmedString(body.image_alt, title),
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    case "event-types": {
      const title = asTrimmedString(body.title);
      const optionLabel = asTrimmedString(body.option_label, title);
      if (!title) {
        return { error: "Judul jenis acara wajib diisi." };
      }
      return {
        data: {
          slug: slug || `event-${Date.now()}`,
          title,
          option_label: optionLabel,
          description: asTrimmedString(body.description),
          icon_url: asOptionalString(body.icon_url) || "/assets/icon-event-festival.svg",
          show_card: body.show_card === undefined ? true : Boolean(body.show_card),
          sort_order: sortOrder,
          is_active: isActive
        }
      };
    }

    default:
      return { error: "Resource tidak dikenal." };
  }
}

function createAdminRouter(repo) {
  const router = express.Router();
  router.use(requireAdmin);

  router.get("/overview", async (_request, response, next) => {
    try {
      const [stats, registrations, bookings, sections] = await Promise.all([
        repo.getDashboardStats(),
        repo.listRegistrations(),
        repo.listBookings(),
        repo.listSections()
      ]);
      return response.json({ stats, registrations, bookings, sections });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/registrations", async (_request, response, next) => {
    try {
      const items = await repo.listRegistrations();
      return response.json({ items });
    } catch (error) {
      return next(error);
    }
  });

  router.patch("/registrations/:id", async (request, response, next) => {
    const id = parseIntId(request.params.id);
    const status = asTrimmedString(request.body?.status);
    if (!id || !VALID_REGISTRATION_STATUSES.has(status)) {
      return response.status(400).json({ message: "Status pendaftaran tidak valid." });
    }
    try {
      const updated = await repo.updateRegistrationStatus(id, status);
      if (!updated) {
        return response.status(404).json({ message: "Data pendaftaran tidak ditemukan." });
      }
      return response.json({ item: updated });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/registrations/:id", async (request, response, next) => {
    const id = parseIntId(request.params.id);
    if (!id) {
      return response.status(400).json({ message: "ID tidak valid." });
    }
    try {
      const deleted = await repo.deleteRegistration(id);
      if (!deleted) {
        return response.status(404).json({ message: "Data pendaftaran tidak ditemukan." });
      }
      return response.json({ message: "Data pendaftaran dihapus." });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/bookings", async (_request, response, next) => {
    try {
      const items = await repo.listBookings();
      return response.json({ items });
    } catch (error) {
      return next(error);
    }
  });

  router.patch("/bookings/:id", async (request, response, next) => {
    const id = parseIntId(request.params.id);
    const status = asTrimmedString(request.body?.status);
    if (!id || !VALID_BOOKING_STATUSES.has(status)) {
      return response.status(400).json({ message: "Status booking tidak valid." });
    }
    try {
      const updated = await repo.updateBookingStatus(id, status);
      if (!updated) {
        return response.status(404).json({ message: "Data booking tidak ditemukan." });
      }
      return response.json({ item: updated });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/bookings/:id", async (request, response, next) => {
    const id = parseIntId(request.params.id);
    if (!id) {
      return response.status(400).json({ message: "ID tidak valid." });
    }
    try {
      const deleted = await repo.deleteBooking(id);
      if (!deleted) {
        return response.status(404).json({ message: "Data booking tidak ditemukan." });
      }
      return response.json({ message: "Data booking dihapus." });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/sections", async (_request, response, next) => {
    try {
      const items = await repo.listSections();
      return response.json({ items });
    } catch (error) {
      return next(error);
    }
  });

  router.put("/sections/:key", async (request, response, next) => {
    const key = asTrimmedString(request.params.key);
    const title = asTrimmedString(request.body?.title);
    if (!key || !title) {
      return response.status(400).json({ message: "Judul section wajib diisi." });
    }

    try {
      const updated = await repo.updateSection(key, {
        eyebrow: asOptionalString(request.body.eyebrow),
        title,
        subtitle: asOptionalString(request.body.subtitle),
        body: asOptionalString(request.body.body),
        quote: asOptionalString(request.body.quote),
        image_url: asOptionalString(request.body.image_url),
        image_alt: asOptionalString(request.body.image_alt),
        cta_primary_label: asOptionalString(request.body.cta_primary_label),
        cta_primary_href: asOptionalString(request.body.cta_primary_href),
        cta_secondary_label: asOptionalString(request.body.cta_secondary_label),
        cta_secondary_href: asOptionalString(request.body.cta_secondary_href),
        meta: request.body.meta && typeof request.body.meta === "object" ? request.body.meta : {}
      });
      if (!updated) {
        return response.status(404).json({ message: "Section tidak ditemukan." });
      }
      return response.json({ item: updated });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/resources/:resource", async (request, response, next) => {
    const { resource } = request.params;
    if (!RESOURCE_CONFIG[resource]) {
      return response.status(404).json({ message: "Resource tidak ditemukan." });
    }
    try {
      const items = await repo.listResource(resource);
      return response.json({ items });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/resources/:resource", async (request, response, next) => {
    const { resource } = request.params;
    if (!RESOURCE_CONFIG[resource]) {
      return response.status(404).json({ message: "Resource tidak ditemukan." });
    }
    const parsed = normalizeResourcePayload(resource, request.body || {});
    if (parsed.error) {
      return response.status(400).json({ message: parsed.error });
    }
    try {
      const item = await repo.createResource(resource, parsed.data);
      return response.status(201).json({ item });
    } catch (error) {
      if (error.code === "23505") {
        return response.status(409).json({ message: "Slug sudah digunakan, gunakan nama atau slug lain." });
      }
      return next(error);
    }
  });

  router.put("/resources/:resource/:id", async (request, response, next) => {
    const { resource } = request.params;
    const id = parseIntId(request.params.id);
    if (!RESOURCE_CONFIG[resource]) {
      return response.status(404).json({ message: "Resource tidak ditemukan." });
    }
    if (!id) {
      return response.status(400).json({ message: "ID tidak valid." });
    }
    const parsed = normalizeResourcePayload(resource, request.body || {});
    if (parsed.error) {
      return response.status(400).json({ message: parsed.error });
    }
    try {
      const item = await repo.updateResource(resource, id, parsed.data);
      if (!item) {
        return response.status(404).json({ message: "Item tidak ditemukan." });
      }
      return response.json({ item });
    } catch (error) {
      if (error.code === "23505") {
        return response.status(409).json({ message: "Slug sudah digunakan." });
      }
      return next(error);
    }
  });

  router.delete("/resources/:resource/:id", async (request, response, next) => {
    const { resource } = request.params;
    const id = parseIntId(request.params.id);
    if (!RESOURCE_CONFIG[resource]) {
      return response.status(404).json({ message: "Resource tidak ditemukan." });
    }
    if (!id) {
      return response.status(400).json({ message: "ID tidak valid." });
    }
    try {
      const deleted = await repo.deleteResource(resource, id);
      if (!deleted) {
        return response.status(404).json({ message: "Item tidak ditemukan." });
      }
      return response.json({ message: "Item berhasil dihapus." });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createAdminRouter };
