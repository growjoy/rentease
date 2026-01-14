import { Request, Response } from "express";
import db from "../config/db";

export const getAllFasilitas = async (_req: Request, res: Response) => {
    try {
        const [data] = await db.query("SELECT * FROM facilities ORDER BY name ASC");
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data fasilitas" });
    }
};

export const createFasilitas = async (req: Request, res: Response) => {
    try {
        const { name, icon } = req.body;
        await db.query("INSERT INTO facilities (name, icon) VALUES (?,?)", [
            name,
            icon,
        ]);
        res.json({ message: "Fasilitas berhasil ditambahkan" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menambahkan fasilitas" });
    }
};

export const deleteFasilitas = async (req: Request, res: Response) => {
    try {
        await db.query("DELETE FROM facilities WHERE id=?", [req.params.id]);
        res.json({ message: "Fasilitas berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus fasilitas" });
    }
};
