/**
 * PostgreSQL repository layer for Mustika Amarta.
 * Provides uniform queries for public pages, submissions, auth, and admin management.
 */

const RESOURCE_CONFIG = {
  programs: {
    table: "programs",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "title", "description", "image_url", "image_alt", "price_label", "cta_href", "cta_aria_label", "sort_order", "is_active"]
  },
  dances: {
    table: "classic_dances",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "title", "description", "image_url", "image_alt", "action_label", "action_href", "sort_order", "is_active"]
  },
  instruments: {
    table: "traditional_instruments",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "title", "description", "image_url", "image_alt", "features_aria_label", "features", "sort_order", "is_active"],
    jsonFields: ["features"]
  },
  instructors: {
    table: "instructors",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "name", "role", "image_url", "sort_order", "is_active"]
  },
  gallery: {
    table: "gallery_items",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "eyebrow", "title", "image_url", "image_alt", "sort_order", "is_active"]
  },
  "event-types": {
    table: "event_types",
    orderBy: "sort_order ASC, id ASC",
    fields: ["slug", "title", "option_label", "description", "icon_url", "show_card", "sort_order", "is_active"]
  }
};

function createPostgresRepository(pool) {
  async function getPublicSiteContent() {
    const [sectionsRes, programsRes, dancesRes, instrumentsRes, instructorsRes, galleryRes, eventTypesRes] =
      await Promise.all([
        pool.query("SELECT * FROM site_sections ORDER BY key ASC"),
        pool.query("SELECT * FROM programs WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC"),
        pool.query("SELECT * FROM classic_dances WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC"),
        pool.query("SELECT * FROM traditional_instruments WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC"),
        pool.query("SELECT * FROM instructors WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC"),
        pool.query("SELECT * FROM gallery_items WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC"),
        pool.query("SELECT * FROM event_types WHERE is_active = TRUE ORDER BY sort_order ASC, id ASC")
      ]);

    const sections = {};
    for (const row of sectionsRes.rows) {
      sections[row.key] = row;
    }

    return {
      sections,
      programs: programsRes.rows,
      dances: dancesRes.rows,
      instruments: instrumentsRes.rows,
      instructors: instructorsRes.rows,
      gallery: galleryRes.rows,
      eventTypes: eventTypesRes.rows
    };
  }

  async function findUserByEmail(email) {
    const { rows } = await pool.query(
      "SELECT id, name, email, password_hash, role, created_at FROM users WHERE email = $1 LIMIT 1",
      [email]
    );
    return rows[0] || null;
  }

  async function findUserById(id) {
    const { rows } = await pool.query(
      "SELECT id, name, email, role, created_at FROM users WHERE id = $1 LIMIT 1",
      [id]
    );
    return rows[0] || null;
  }

  async function createUser({ name, email, passwordHash, role = "user" }) {
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at`,
      [name, email, passwordHash, role]
    );
    return rows[0];
  }

  async function createRegistration({ name, email }) {
    const { rows } = await pool.query(
      `INSERT INTO registrations (name, email)
       VALUES ($1, $2)
       RETURNING id, name, email, status, created_at`,
      [name, email]
    );
    return rows[0];
  }

  async function listRegistrations() {
    const { rows } = await pool.query(
      "SELECT id, name, email, status, created_at FROM registrations ORDER BY created_at DESC, id DESC"
    );
    return rows;
  }

  async function updateRegistrationStatus(id, status) {
    const { rows } = await pool.query(
      "UPDATE registrations SET status = $1 WHERE id = $2 RETURNING id, name, email, status, created_at",
      [status, id]
    );
    return rows[0] || null;
  }

  async function deleteRegistration(id) {
    const { rowCount } = await pool.query("DELETE FROM registrations WHERE id = $1", [id]);
    return rowCount > 0;
  }

  async function createBooking({ name, phone, location, eventDate, dancerCount, eventType, notes }) {
    const { rows } = await pool.query(
      `INSERT INTO bookings (name, phone, location, event_date, dancer_count, event_type, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, name, phone, location, event_date, dancer_count, event_type, notes, status, created_at`,
      [name, phone, location, eventDate, dancerCount, eventType, notes]
    );
    return rows[0];
  }

  async function listBookings() {
    const { rows } = await pool.query(
      `SELECT id, name, phone, location, event_date, dancer_count, event_type, notes, status, created_at
       FROM bookings
       ORDER BY created_at DESC, id DESC`
    );
    return rows;
  }

  async function updateBookingStatus(id, status) {
    const { rows } = await pool.query(
      `UPDATE bookings SET status = $1 WHERE id = $2
       RETURNING id, name, phone, location, event_date, dancer_count, event_type, notes, status, created_at`,
      [status, id]
    );
    return rows[0] || null;
  }

  async function deleteBooking(id) {
    const { rowCount } = await pool.query("DELETE FROM bookings WHERE id = $1", [id]);
    return rowCount > 0;
  }

  async function listSections() {
    const { rows } = await pool.query("SELECT * FROM site_sections ORDER BY key ASC");
    return rows;
  }

  async function updateSection(key, payload) {
    const { rows } = await pool.query(
      `UPDATE site_sections
       SET eyebrow = $1,
           title = $2,
           subtitle = $3,
           body = $4,
           quote = $5,
           image_url = $6,
           image_alt = $7,
           cta_primary_label = $8,
           cta_primary_href = $9,
           cta_secondary_label = $10,
           cta_secondary_href = $11,
           meta = $12::jsonb,
           updated_at = NOW()
       WHERE key = $13
       RETURNING *`,
      [
        payload.eyebrow ?? null,
        payload.title,
        payload.subtitle ?? null,
        payload.body ?? null,
        payload.quote ?? null,
        payload.image_url ?? null,
        payload.image_alt ?? null,
        payload.cta_primary_label ?? null,
        payload.cta_primary_href ?? null,
        payload.cta_secondary_label ?? null,
        payload.cta_secondary_href ?? null,
        JSON.stringify(payload.meta || {}),
        key
      ]
    );
    return rows[0] || null;
  }

  async function listResource(resourceKey) {
    const config = RESOURCE_CONFIG[resourceKey];
    if (!config) return null;
    const { rows } = await pool.query(`SELECT * FROM ${config.table} ORDER BY ${config.orderBy}`);
    return rows;
  }

  async function createResource(resourceKey, payload) {
    const config = RESOURCE_CONFIG[resourceKey];
    if (!config) return null;

    const columns = config.fields;
    const values = columns.map((field) => {
      const val = payload[field];
      if (config.jsonFields && config.jsonFields.includes(field)) {
        return JSON.stringify(Array.isArray(val) ? val : []);
      }
      return val;
    });
    const placeholders = columns.map((field, index) =>
      config.jsonFields && config.jsonFields.includes(field) ? `$${index + 1}::jsonb` : `$${index + 1}`
    );

    const { rows } = await pool.query(
      `INSERT INTO ${config.table} (${columns.join(", ")})
       VALUES (${placeholders.join(", ")})
       RETURNING *`,
      values
    );
    return rows[0];
  }

  async function updateResource(resourceKey, id, payload) {
    const config = RESOURCE_CONFIG[resourceKey];
    if (!config) return null;

    const setClauses = config.fields.map((field, index) =>
      config.jsonFields && config.jsonFields.includes(field)
        ? `${field} = $${index + 1}::jsonb`
        : `${field} = $${index + 1}`
    );
    const values = config.fields.map((field) => {
      const val = payload[field];
      if (config.jsonFields && config.jsonFields.includes(field)) {
        return JSON.stringify(Array.isArray(val) ? val : []);
      }
      return val;
    });
    values.push(id);

    const { rows } = await pool.query(
      `UPDATE ${config.table}
       SET ${setClauses.join(", ")}, updated_at = NOW()
       WHERE id = $${values.length}
       RETURNING *`,
      values
    );
    return rows[0] || null;
  }

  async function deleteResource(resourceKey, id) {
    const config = RESOURCE_CONFIG[resourceKey];
    if (!config) return null;
    const { rowCount } = await pool.query(`DELETE FROM ${config.table} WHERE id = $1`, [id]);
    return rowCount > 0;
  }

  async function getDashboardStats() {
    const [regCount, bookingCount, programCount, galleryCount, instructorCount] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS count FROM registrations"),
      pool.query("SELECT COUNT(*)::int AS count FROM bookings"),
      pool.query("SELECT COUNT(*)::int AS count FROM programs"),
      pool.query("SELECT COUNT(*)::int AS count FROM gallery_items"),
      pool.query("SELECT COUNT(*)::int AS count FROM instructors")
    ]);

    return {
      registrations: regCount.rows[0].count,
      bookings: bookingCount.rows[0].count,
      programs: programCount.rows[0].count,
      gallery: galleryCount.rows[0].count,
      instructors: instructorCount.rows[0].count
    };
  }

  return {
    getPublicSiteContent,
    findUserByEmail,
    findUserById,
    createUser,
    createRegistration,
    listRegistrations,
    updateRegistrationStatus,
    deleteRegistration,
    createBooking,
    listBookings,
    updateBookingStatus,
    deleteBooking,
    listSections,
    updateSection,
    listResource,
    createResource,
    updateResource,
    deleteResource,
    getDashboardStats,
    close: () => pool.end()
  };
}

module.exports = {
  RESOURCE_CONFIG,
  createPostgresRepository
};
