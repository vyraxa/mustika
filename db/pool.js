const { Pool } = require("pg");

/**
 * Build a PostgreSQL connection pool from environment variables or explicit options.
 */
function createPool(options = {}) {
  const connectionString = options.connectionString || process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL belum dikonfigurasi. Salin .env.example ke .env dan isi string koneksi PostgreSQL."
    );
  }

  const useSsl =
    options.ssl !== undefined
      ? options.ssl
      : process.env.DATABASE_SSL === "true" || /sslmode=require/i.test(connectionString);

  return new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : false
  });
}

module.exports = { createPool };
