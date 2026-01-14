import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt";

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        name: string;
        role: string;
      };
    }
  }
}

/**
 * General authentication middleware
 * Verifies JWT token and attaches user data to request
 */
export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token tidak ditemukan" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token tidak valid" });
  }
};

/**
 * Role-based authorization middleware factory
 * @param allowedRoles - Array of roles that are allowed to access the route
 */
export const requireRole = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Akses ditolak. Role Anda tidak memiliki izin untuk mengakses resource ini."
      });
    }

    next();
  };
};

/**
 * Middleware untuk route yang hanya bisa diakses admin
 */
export const requireAdmin = [authenticate, requireRole("admin")];

/**
 * Middleware untuk route yang hanya bisa diakses penyewa
 */
export const requirePenyewa = [authenticate, requireRole("penyewa")];

/**
 * Middleware untuk route yang hanya bisa diakses pemilik kos
 */
export const requirePemilik = [authenticate, requireRole("pemilikkos")];

/**
 * Middleware untuk route yang bisa diakses penyewa atau pemilik
 */
export const requirePenyewaOrPemilik = [authenticate, requireRole("penyewa", "pemilikkos")];

/**
 * Legacy middleware for backward compatibility
 * @deprecated Use requireAdmin instead
 */
export const authAdmin = authenticate;
