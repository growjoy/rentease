import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db";
import { JWT_SECRET } from "../config/jwt";

/**
 * User Registration
 * Allows registration for 'penyewa' and 'pemilikkos' roles only
 */
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, phone, address } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "Nama, email, password, dan role wajib diisi"
      });
    }

    // Only allow penyewa and pemilikkos to register
    if (role !== "penyewa" && role !== "pemilikkos") {
      return res.status(400).json({
        message: "Role hanya boleh 'penyewa' atau 'pemilikkos'"
      });
    }

    // Check if email already exists
    const [existing]: any = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const [result]: any = await db.query(
      "INSERT INTO users (name, email, password, role, phone, address) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, hashedPassword, role, phone || null, address || null]
    );

    // Get the created user (without password)
    const [newUser]: any = await db.query(
      "SELECT id, name, email, role, phone, address, created_at FROM users WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "Registrasi berhasil",
      user: newUser[0]
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

/**
 * User Login
 * Returns JWT token and user information
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email dan password wajib diisi" });
    }

    // Find user by email
    const [rows]: any = await db.query(
      "SELECT id, name, email, password, role, phone, address FROM users WHERE email = ?",
      [email]
    );

    if (!rows.length) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    const user = rows[0];

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    // Generate JWT token with user data
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Return token and user info (without password)
    res.json({
      message: "Login berhasil",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

/**
 * Get Current User Profile
 * Returns logged-in user information
 */
export const getProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const [rows]: any = await db.query(
      "SELECT id, name, email, role, phone, address, created_at FROM users WHERE id = ?",
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json({ user: rows[0] });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

/**
 * Change Password
 * Allows user to change their password
 */
export const changePassword = async (req: Request, res: Response) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        message: "Password lama dan password baru wajib diisi"
      });
    }

    // Get current user with password
    const [rows]: any = await db.query(
      "SELECT password FROM users WHERE id = ?",
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    // Verify old password
    const validPassword = await bcrypt.compare(oldPassword, rows[0].password);
    if (!validPassword) {
      return res.status(400).json({ message: "Password lama salah" });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedPassword, req.user.id]
    );

    res.json({ message: "Password berhasil diubah" });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

/**
 * Legacy login function for admin
 * @deprecated Use login() instead
 */
export const loginAdmin = login;