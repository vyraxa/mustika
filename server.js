require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const cookieParser = require("cookie-parser");
const express = require("express");
const { createPool } = require("./db/pool");
const { createPostgresRepository } = require("./db/repository");
const { ensureSchema, seedDatabase } = require("./db/seed");
const { attachAuth } = require("./middleware/auth");
const { createAuthRouter } = require("./routes/authRoutes");
const { createAdminRouter } = require("./routes/adminRoutes");

const projectDirectory = __dirname;
const assetsDirectory = path.join(projectDirectory, "assets");
const distDirectory = path.join(projectDirectory, "dist");
const distIndexHtml = path.join(distDirectory, "index.html");
const rootIndexHtml = path.join(projectDirectory, "index.html");

function createApp(options = {}) {
  const ownPool = !options.repository && !options.pool;
  const pool = options.pool || (options.repository ? null : createPool(options));
  const repository = options.repository || createPostgresRepository(pool);
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "64kb" }));
  app.use(cookieParser());
  app.use(attachAuth({ jwtSecret: options.jwtSecret }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok", database: "postgresql" });
  });

  app.get("/api/content", async (_request, response, next) => {
    try {
      const content = await repository.getPublicSiteContent();
      return response.json(content);
    } catch (error) {
      return next(error);
    }
  });

  app.use("/api/auth", createAuthRouter(repository, { jwtSecret: options.jwtSecret }));
  app.use("/api/admin", createAdminRouter(repository));

  app.post("/api/registrations", async (request, response, next) => {
    const body =
      request.body && typeof request.body === "object" && !Array.isArray(request.body)
        ? request.body
        : {};
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
      return response.status(400).json({ message: "Nama wajib diisi dan maksimal 100 karakter." });
    }

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response.status(400).json({ message: "Masukkan alamat email yang valid." });
    }

    try {
      const registration = await repository.createRegistration({ name, email });
      return response.status(201).json({
        message: "Pendaftaran berhasil diterima.",
        registration: {
          id: registration.id,
          name: registration.name,
          createdAt: registration.created_at
        }
      });
    } catch (error) {
      if (error.code === "23505" || error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return response.status(409).json({ message: "Email tersebut sudah terdaftar." });
      }

      return next(error);
    }
  });

  app.post("/api/bookings", async (request, response, next) => {
    const body =
      request.body && typeof request.body === "object" && !Array.isArray(request.body)
        ? request.body
        : {};
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim().replace(/\s+/g, " ") : "";
    const eventDate = typeof body.event_date === "string" ? body.event_date.trim() : "";
    const eventType = typeof body.event_type === "string" ? body.event_type.trim() : "";
    const parsedDancerCount =
      body.dancer_count !== undefined && body.dancer_count !== null && body.dancer_count !== ""
        ? Number.parseInt(body.dancer_count, 10)
        : null;
    const dancerCount = Number.isInteger(parsedDancerCount) && parsedDancerCount > 0 ? parsedDancerCount : null;
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";

    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
      return response.status(400).json({ message: "Nama wajib diisi dan maksimal 100 karakter." });
    }

    if (!phone || phone.length > 50) {
      return response.status(400).json({ message: "Nomor WhatsApp wajib diisi." });
    }

    if (!location || location.length > 255) {
      return response.status(400).json({ message: "Lokasi acara wajib diisi." });
    }

    if (!eventDate) {
      return response.status(400).json({ message: "Tanggal acara wajib diisi." });
    }

    if (!eventType) {
      return response.status(400).json({ message: "Jenis kegiatan wajib dipilih." });
    }

    try {
      const booking = await repository.createBooking({
        name,
        phone,
        location,
        eventDate,
        dancerCount,
        eventType,
        notes: notes || null
      });
      return response.status(201).json({
        message: "Permintaan booking berhasil diterima! Tim Mustika Amarta akan segera menghubungi Anda.",
        booking: {
          id: booking.id,
          name: booking.name,
          createdAt: booking.created_at
        }
      });
    } catch (error) {
      return next(error);
    }
  });

  app.use("/assets", express.static(assetsDirectory, { dotfiles: "ignore", index: false }));
  app.use(express.static(distDirectory, { dotfiles: "ignore", index: false }));

  app.get(
    [
      "/",
      "/profile",
      "/profile.html",
      "/gallery",
      "/gallery.html",
      "/booking",
      "/booking.html",
      "/login",
      "/admin"
    ],
    (_request, response, next) => {
      const entryFile = fs.existsSync(distIndexHtml) ? distIndexHtml : rootIndexHtml;
      response.sendFile(entryFile, (error) => {
        if (error) {
          next(error);
        }
      });
    }
  );

  app.use((request, response) => {
    if (request.path.startsWith("/api/")) {
      return response.status(404).json({ message: "Endpoint tidak ditemukan." });
    }

    if (request.method === "GET" && !request.path.startsWith("/assets/")) {
      const entryFile = fs.existsSync(distIndexHtml) ? distIndexHtml : rootIndexHtml;
      return response.sendFile(entryFile);
    }

    return response.status(404).type("text").send("Halaman tidak ditemukan.");
  });

  app.use((error, _request, response, _next) => {
    if (error.type === "entity.parse.failed") {
      return response.status(400).json({ message: "Format permintaan tidak valid." });
    }

    if (error.type === "entity.too.large") {
      return response.status(413).json({ message: "Data permintaan terlalu besar." });
    }

    console.error("Request failed:", error.message);
    if (response.headersSent) {
      return;
    }

    return response.status(500).json({ message: "Terjadi kesalahan server. Silakan coba lagi." });
  });

  return {
    app,
    pool,
    repository,
    closeDatabase: async () => {
      if (ownPool && pool) {
        await pool.end();
      }
    }
  };
}

async function startServer() {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "127.0.0.1";

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT harus berupa angka antara 1 dan 65535.");
  }

  const pool = createPool();
  await ensureSchema(pool);
  await seedDatabase(pool);

  const { app, closeDatabase } = createApp({ pool });
  const server = app.listen(port, host, () => {
    console.log(`Mustika Amarta berjalan di http://${host}:${port}`);
  });

  server.on("error", async (error) => {
    console.error("Server failed to start:", error.message);
    await closeDatabase();
    process.exitCode = 1;
  });

  const shutdown = () => {
    server.close(async () => {
      await closeDatabase();
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Gagal menjalankan server:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
