const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const { createApp } = require("../server");

async function withServer(runTest) {
  const { app, closeDatabase } = createApp({ databasePath: ":memory:" });
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const address = server.address();
    await runTest(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    closeDatabase();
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
    for (const route of ["/", "/profile", "/gallery", "/booking"]) {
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
