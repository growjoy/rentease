import { Request, Response } from "express";
import db from "../config/db";

export const getAllUsers = async (_req: Request, res: Response) => {
    try {
        const [data] = await db.query("SELECT id, nama, email, role, created_at FROM users");
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data users" });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { nama, email, password, role } = req.body;
        // In a real app, password should be hashed here.
        await db.query(
            "INSERT INTO users (nama, email, password, role) VALUES (?,?,?,?)",
            [nama, email, password, role]
        );
        res.json({ message: "User berhasil ditambahkan" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menambahkan user" });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { nama, email, role, password } = req.body;

        // Only update password if provided
        if (password) {
            await db.query(
                "UPDATE users SET nama=?, email=?, role=?, password=? WHERE id=?",
                [nama, email, role, password, id]
            );
        } else {
            await db.query(
                "UPDATE users SET nama=?, email=?, role=? WHERE id=?",
                [nama, email, role, id]
            );
        }

        res.json({ message: "User berhasil diupdate" });
    } catch (error) {
        res.status(500).json({ message: "Gagal mengupdate user" });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        await db.query("DELETE FROM users WHERE id=?", [req.params.id]);
        res.json({ message: "User berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus user" });
    }
};
