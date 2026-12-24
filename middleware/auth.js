const jwt = require("jsonwebtoken");

const COOKIE_NAME = "mustika_token";

function getJwtSecret(explicitSecret) {
  return explicitSecret || process.env.JWT_SECRET || "112223333";
}

function signAuthToken(user, options = {}) {
  const secret = getJwtSecret(options.jwtSecret);
  const expiresIn = options.expiresIn || process.env.JWT_EXPIRES_IN || "7d";
  return jwt.sign(
    {
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    secret,
    { expiresIn }
  );
}

function attachAuth(options = {}) {
  const secret = getJwtSecret(options.jwtSecret);

  return (request, _response, next) => {
    const token = request.cookies?.[COOKIE_NAME];
    if (!token) {
      request.user = null;
      return next();
    }

    try {
      const payload = jwt.verify(token, secret);
      request.user = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        role: payload.role
      };
    } catch {
      request.user = null;
    }

    return next();
  };
}

function requireAuth(request, response, next) {
  if (!request.user) {
    return response.status(401).json({ message: "Silakan login terlebih dahulu." });
  }
  return next();
}

function requireAdmin(request, response, next) {
  if (!request.user) {
    return response.status(401).json({ message: "Silakan login terlebih dahulu." });
  }
  if (request.user.role !== "admin") {
    return response.status(403).json({ message: "Akses ditolak. Khusus role admin." });
  }
  return next();
}

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === "production"
  };
}

module.exports = {
  COOKIE_NAME,
  signAuthToken,
  attachAuth,
  requireAuth,
  requireAdmin,
  getCookieOptions
};
