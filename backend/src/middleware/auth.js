import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: { message: "Yetkilendirme token'ı eksik veya geçersiz." },
    });
  }

  const token = authHeader.slice(7); // Baştaki "Bearer " (7 karakter) kısmını atar

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub };
    next();
  } catch {
    return res.status(401).json({
      error: { message: "Geçersiz veya süresi dolmuş token." },
    });
  }
}