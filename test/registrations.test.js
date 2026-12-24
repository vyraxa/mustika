const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const { createApp } = require("../server");
const { hashPassword } = require("../db/password");
const {
  DEFAULT_CLASSIC_DANCES,
  DEFAULT_EVENT_TYPES,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_INSTRUCTORS,
  DEFAULT_INSTRUMENTS,
  DEFAULT_PROGRAMS,
  DEFAULT_SECTIONS
} = require("../db/seed");

function createInMemoryRepository() {
  const users = [
    {
      id: 1,
      name: "Admin Mustika",
      email: "admin@mustikaamarta.com",
      password_hash: hashPassword("AdminMustika123!"),
      role: "admin",
      created_at: new Date().toISOString()
    }
  ];
  const sections = Object.fromEntries(
    DEFAULT_SECTIONS.map((s) => [s.key, { ...s, updated_at: new Date().toISOString() }])
  );
  const resources = {
    programs: DEFAULT_PROGRAMS.map((item, i) => ({ id: i + 1, is_active: true, ...item })),
    dances: DEFAULT_CLASSIC_DANCES.map((item, i) => ({ id: i + 1, is_active: true, ...item })),
    instruments: DEFAULT_INSTRUMENTS.map((item, i) => ({ id: i + 1, is_active: true, ...item })),
    instructors: DEFAULT_INSTRUCTORS.map((item, i) => ({ id: i + 1, is_active: true, ...item })),
    gallery: DEFAULT_GALLERY_ITEMS.map((item, i) => ({ id: i + 1, is_active: true, ...item })),
    "event-types": DEFAULT_EVENT_TYPES.map((item, i) => ({ id: i + 1, is_active: true, ...item }))
  };
  const registrations = [];
  const bookings = [];
  let nextId = 100;

  return {
    async getPublicSiteContent() {
      return {
        sections,
        programs: resources.programs.filter((x) => x.is_active),
        dances: resources.dances.filter((x) => x.is_active),
        instruments: resources.instruments.filter((x) => x.is_active),
        instructors: resources.instructors.filter((x) => x.is_active),
        gallery: resources.gallery.filter((x) => x.is_active),
        eventTypes: resources["event-types"].filter((x) => x.is_active)
      };
    },
    async findUserByEmail(email) {
      return users.find((u) => u.email === email) || null;
    },
    async findUserById(id) {
      return users.find((u) => u.id === id) || null;
    },
    async createUser({ name, email, passwordHash, role }) {
      if (users.some((u) => u.email === email)) {
        const err = new Error("duplicate");
        err.code = "23505";
        throw err;
      }
      const user = { id: ++nextId, name, email, password_hash: passwordHash, role, created_at: new Date().toISOString() };
      users.push(user);
      return user;
    },
    async createRegistration({ name, email }) {
      if (registrations.some((r) => r.email === email)) {
        const err = new Error("duplicate");
        err.code = "23505";
        throw err;
      }
      const reg = { id: ++nextId, name, email, status: "pending", created_at: new Date().toISOString() };
      registrations.push(reg);
      return reg;
    },
    async listRegistrations() {
      return [...registrations];
    },
    async updateRegistrationStatus(id, status) {
      const reg = registrations.find((r) => r.id === id);
      if (!reg) return null;
      reg.status = status;
      return reg;
    },
    async deleteRegistration(id) {
      const idx = registrations.findIndex((r) => r.id === id);
      if (idx === -1) return false;
      registrations.splice(idx, 1);
      return true;
    },
    async createBooking({ name, phone, location, eventDate, dancerCount, eventType, notes }) {
      const booking = {
        id: ++nextId,
        name,
        phone,
        location,
        event_date: eventDate,
        dancer_count: dancerCount,
        event_type: eventType,
        notes,
        status: "pending",
        created_at: new Date().toISOString()
      };
      bookings.push(booking);
      return booking;
    },
    async listBookings() {
      return [...bookings];
    },
    async updateBookingStatus(id, status) {
      const booking = bookings.find((b) => b.id === id);
      if (!booking) return null;
      booking.status = status;
      return booking;
    },
    async deleteBooking(id) {
      const idx = bookings.findIndex((b) => b.id === id);
      if (idx === -1) return false;
      bookings.splice(idx, 1);
      return true;
    },
    async listSections() {
      return Object.values(sections);
    },
    async updateSection(key, payload) {
      if (!sections[key]) return null;
      sections[key] = { ...sections[key], ...payload, key, updated_at: new Date().toISOString() };
      return sections[key];
    },
    async listResource(resourceKey) {
      return resources[resourceKey] ? [...resources[resourceKey]] : null;
    },
    async createResource(resourceKey, payload) {
      const list = resources[resourceKey];
      if (!list) return null;
      if (list.some((item) => item.slug === payload.slug)) {
        const err = new Error("duplicate");
        err.code = "23505";
        throw err;
      }
      const item = { id: ++nextId, ...payload };
      list.push(item);
      return item;
    },
    async updateResource(resourceKey, id, payload) {
      const list = resources[resourceKey];
      if (!list) return null;
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...payload, id };
      return list[idx];
    },
    async deleteResource(resourceKey, id) {
      const list = resources[resourceKey];
      if (!list) return null;
      const idx = list.findIndex((item) => item.id === id);
      if (idx === -1) return false;
      list.splice(idx, 1);
      return true;
    },
    async getDashboardStats() {
      return {
        registrations: registrations.length,
        bookings: bookings.length,
        programs: resources.programs.length,
        gallery: resources.gallery.length,
        instructors: resources.instructors.length
      };
    }
  };
}

async function withServer(runTest) {
  const repository = createInMemoryRepository();
  const { app, closeDatabase } = createApp({
    repository,
    jwtSecret: "test-jwt-secret"
  });
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const address = server.address();
    await runTest(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    await closeDatabase();
  }
}

test("accepts and stores a valid registration", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/registrations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "  Ayu   Amarta ", email: "AYU@example.com" })
    });
    const result = await response.json();

    assert.equal(response.status, 201);
    assert.equal(result.registration.name, "Ayu Amarta");
    assert.equal(result.message, "Pendaftaran berhasil diterima.");
  });
});

test("rejects invalid registration fields", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/registrations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Ayu", email: "not-an-email" })
    });
    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.message, "Masukkan alamat email yang valid.");
  });
});

test("rejects malformed JSON with a client error", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/registrations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{invalid"
    });
    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.message, "Format permintaan tidak valid.");
  });
});

test("rejects duplicate email addresses regardless of letter case", async () => {
  await withServer(async (baseUrl) => {
    const submit = (email) =>
      fetch(`${baseUrl}/api/registrations`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "Ayu Amarta", email })
      });

    const firstResponse = await submit("ayu@example.com");
    const duplicateResponse = await submit("AYU@example.com");

    assert.equal(firstResponse.status, 201);
    assert.equal(duplicateResponse.status, 409);
  });
});

test("serves React SPA entry for app routes", async () => {
  await withServer(async (baseUrl) => {
    for (const route of ["/", "/profile", "/gallery", "/booking", "/login", "/admin"]) {
      const response = await fetch(`${baseUrl}${route}`);
      const html = await response.text();

      assert.equal(response.status, 200);
      assert.match(html, /<title>Mustika Amarta — Pelestari Budaya Nusantara<\/title>/);
      assert.match(html, /<div id="root"><\/div>/);
    }
  });
});

test("serves static assets correctly", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/assets/booking-reog.png`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") || "", /^image\/png/);
  });
});

test("accepts and stores a valid booking request", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/bookings`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Raden Mas Budi",
        phone: "081234567890",
        location: "Gedung Pewayangan Kautaman, Jakarta",
        event_date: "2026-12-15",
        dancer_count: 8,
        event_type: "Festival Budaya",
        notes: "Membutuhkan iringan gamelan live jika memungkinkan."
      })
    });
    const result = await response.json();

    assert.equal(response.status, 201);
    assert.equal(result.booking.name, "Raden Mas Budi");
    assert.match(result.message, /Permintaan booking berhasil diterima/);
  });
});

test("rejects invalid or missing booking fields", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/bookings`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "",
        phone: "081234567890"
      })
    });
    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.message, "Nama wajib diisi dan maksimal 100 karakter.");
  });
});

test("serves dynamic website content from /api/content", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/content`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.programs.length, 3);
    assert.equal(data.dances.length, 3);
    assert.equal(data.instruments.length, 3);
    assert.equal(data.instructors.length, 4);
    assert.equal(data.gallery.length, 6);
    assert.equal(data.eventTypes.length, 6);
    assert.ok(data.sections.home_hero);
  });
});

test("enforces admin role and allows admin content + booking management", async () => {
  await withServer(async (baseUrl) => {
    // 1. Unauthenticated request is rejected with 401
    const unauthRes = await fetch(`${baseUrl}/api/admin/overview`);
    assert.equal(unauthRes.status, 401);

    // 2. Standard user is rejected with 403
    const userRegRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Dewi User",
        email: "dewi@example.com",
        password: "Password123!"
      })
    });
    assert.equal(userRegRes.status, 201);
    const userCookie = userRegRes.headers.get("set-cookie").split(";")[0];

    const forbiddenRes = await fetch(`${baseUrl}/api/admin/overview`, {
      headers: { cookie: userCookie }
    });
    assert.equal(forbiddenRes.status, 403);

    // 3. Admin login succeeds and allows CRUD
    const adminLoginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: "admin@mustikaamarta.com",
        password: "AdminMustika123!"
      })
    });
    assert.equal(adminLoginRes.status, 200);
    const adminLoginData = await adminLoginRes.json();
    assert.equal(adminLoginData.user.role, "admin");
    const adminCookie = adminLoginRes.headers.get("set-cookie").split(";")[0];

    const createGalleryRes = await fetch(`${baseUrl}/api/admin/resources/gallery`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie: adminCookie },
      body: JSON.stringify({
        eyebrow: "FESTIVAL • 2026",
        title: "Tari Bedhaya",
        image_url: "/assets/gallery-serimpi.png"
      })
    });
    assert.equal(createGalleryRes.status, 201);

    const contentRes = await fetch(`${baseUrl}/api/content`);
    const contentData = await contentRes.json();
    assert.equal(contentData.gallery.length, 7);
    assert.equal(contentData.gallery[6].title, "Tari Bedhaya");
  });
});
