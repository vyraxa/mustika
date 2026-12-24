const express = require("express");
const { hashPassword, verifyPassword } = require("../db/password");
const { COOKIE_NAME, getCookieOptions, signAuthToken } = require("../middleware/auth");

function createAuthRouter(repo, options = {}) {
  const router = express.Router();

  router.get("/me", (request, response) => {
    return response.json({ user: request.user || null });
  });

  router.post("/login", async (request, response, next) => {
    const body =
      request.body && typeof request.body === "object" && !Array.isArray(request.body)
        ? request.body
        : {};
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return response.status(400).json({ message: "Email dan password wajib diisi." });
    }

    try {
      const user = await repo.findUserByEmail(email);
      if (!user || !verifyPassword(password, user.password_hash)) {
        return response.status(401).json({ message: "Email atau password tidak sesuai." });
      }

      const publicUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };
      const token = signAuthToken(publicUser, options);
      response.cookie(COOKIE_NAME, token, getCookieOptions());

      return response.json({
        message: "Login berhasil.",
        user: publicUser
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/register", async (request, response, next) => {
    const body =
      request.body && typeof request.body === "object" && !Array.isArray(request.body)
        ? request.body
        : {};
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!name || name.length > 100) {
      return response.status(400).json({ message: "Nama wajib diisi dan maksimal 100 karakter." });
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response.status(400).json({ message: "Masukkan alamat email yang valid." });
    }
    if (password.length < 8) {
      return response.status(400).json({ message: "Password minimal 8 karakter." });
    }

    try {
      const user = await repo.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
        role: "user"
      });
      const token = signAuthToken(user, options);
      response.cookie(COOKIE_NAME, token, getCookieOptions());

      return response.status(201).json({
        message: "Akun berhasil dibuat.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      if (error.code === "23505" || error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return response.status(409).json({ message: "Email tersebut sudah terdaftar." });
      }
      return next(error);
    }
  });

  router.post("/logout", (_request, response) => {
    response.clearCookie(COOKIE_NAME, { path: "/" });
    return response.json({ message: "Logout berhasil." });
  });

  return router;
}

module.exports = { createAuthRouter };
