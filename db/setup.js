require("dotenv").config();
const { createPool } = require("./pool");
const { ensureSchema, seedDatabase } = require("./seed");

async function main() {
  const pool = createPool();
  try {
    console.log("Menjalankan migrasi schema PostgreSQL...");
    await ensureSchema(pool);
    console.log("Menjalankan seed data awal dan akun admin...");
    await seedDatabase(pool);
    console.log("Setup database PostgreSQL Mustika Amarta selesai.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Gagal setup database:", error.message);
  process.exitCode = 1;
});
