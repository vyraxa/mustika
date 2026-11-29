const fs = require("node:fs");
const path = require("node:path");
const Database = require("better-sqlite3");
const express = require("express");

const projectDirectory = __dirname;
const assetsDirectory = path.join(projectDirectory, "assets");

function createApp(options = {}) {
  const databasePath =
    options.databasePath || process.env.DATABASE_PATH || path.join(projectDirectory, "data", "registrations.sqlite");

  if (databasePath !== ":memory:") {
    fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  }

  const database = new Database(databasePath);
  database.pragma("journal_mode = WAL");
  database.exec(`
    CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 100),
      email TEXT NOT NULL UNIQUE CHECK(length(email) <= 254),
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 100),
      phone TEXT NOT NULL CHECK(length(phone) BETWEEN 1 AND 50),
      location TEXT NOT NULL CHECK(length(location) BETWEEN 1 AND 255),
      event_date TEXT NOT NULL,
      dancer_count INTEGER,
      event_type TEXT NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );
  `);

  const insertRegistration = database.prepare(
    "INSERT INTO registrations (name, email) VALUES (?, ?) RETURNING id, name, created_at"
  );
  const insertBooking = database.prepare(
    "INSERT INTO bookings (name, phone, location, event_date, dancer_count, event_type, notes) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id, name, created_at"
  );
  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.post("/api/registrations", (request, response, next) => {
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
      const registration = insertRegistration.get(name, email);
      return response.status(201).json({
        message: "Pendaftaran berhasil diterima.",
        registration: {
          id: registration.id,
          name: registration.name,
          createdAt: registration.created_at
        }
      });
    } catch (error) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return response.status(409).json({ message: "Email tersebut sudah terdaftar." });
      }

      return next(error);
    }
  });

  app.post("/api/bookings", (request, response, next) => {
    const body =
      request.body && typeof request.body === "object" && !Array.isArray(request.body)
        ? request.body
        : {};
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim().replace(/\s+/g, " ") : "";
    const eventDate = typeof body.event_date === "string" ? body.event_date.trim() : "";
    const eventType = typeof body.event_type === "string" ? body.event_type.trim() : "";
    const parsedDancerCount = body.dancer_count !== undefined && body.dancer_count !== null && body.dancer_count !== ""
      ? parseInt(body.dancer_count, 10)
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
      const booking = insertBooking.get(
        name,
        phone,
        location,
        eventDate,
        dancerCount,
        eventType,
        notes || null
      );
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

  app.get("/", (_request, response, next) => {
    response.sendFile(path.join(projectDirectory, "index.html"), (error) => {
      if (error) {
        next(error);
      }
    });
  });

  app.get(["/profile", "/profile.html"], (_request, response, next) => {
    response.sendFile(path.join(projectDirectory, "profile.html"), (error) => {
      if (error) {
        next(error);
      }
    });
  });

  app.get(["/gallery", "/gallery.html"], (_request, response, next) => {
    response.sendFile(path.join(projectDirectory, "gallery.html"), (error) => {
      if (error) {
        next(error);
      }
    });
  });

  app.get(["/booking", "/booking.html"], (_request, response, next) => {
    response.sendFile(path.join(projectDirectory, "booking.html"), (error) => {
      if (error) {
        next(error);
      }
    });
  });

  app.get("/styles.css", (_request, response, next) => {
    response.sendFile(path.join(projectDirectory, "styles.css"), (error) => {
      if (error) {
        next(error);
      }
    });
  });

  app.use("/assets", express.static(assetsDirectory, { dotfiles: "ignore", index: false }));
  app.use("/components", express.static(path.join(projectDirectory, "components"), { dotfiles: "ignore", index: false }));

  app.use((request, response) => {
    if (request.path.startsWith("/api/")) {
      return response.status(404).json({ message: "Endpoint tidak ditemukan." });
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
    closeDatabase: () => database.close()
  };
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "127.0.0.1";

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT harus berupa angka antara 1 dan 65535.");
  }

  const { app, closeDatabase } = createApp();
  const server = app.listen(port, host, () => {
    console.log(`Mustika Amarta berjalan di http://${host}:${port}`);
  });

  server.on("error", (error) => {
    console.error("Server failed to start:", error.message);
    closeDatabase();
    process.exitCode = 1;
  });

  const shutdown = () => {
    server.close(() => {
      closeDatabase();
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

module.exports = { createApp };
