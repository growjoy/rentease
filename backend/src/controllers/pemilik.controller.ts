import { Request, Response } from "express";
import db from "../config/db";
import { RowDataPacket } from "mysql2";

/**
 * Get Pemilik Dashboard Statistics
 * Returns: jumlahKos, kosTersewa, pendapatanBulanIni
 */
export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // Count total kos owned by this user
        const [kosCount]: any = await db.query(
            "SELECT COUNT(*) as total FROM kosan WHERE owner_id = ?",
            [req.user.id]
        );

        // Count kos that are currently rented (have active bookings)
        const [rentedCount]: any = await db.query(
            `SELECT COUNT(DISTINCT kos_id) as total 
       FROM bookings 
       WHERE kos_id IN (SELECT id FROM kosan WHERE owner_id = ?) 
       AND status IN ('confirmed', 'completed')
       AND end_date >= CURDATE()`,
            [req.user.id]
        );

        // Calculate revenue for current month
        const [monthlyRevenue]: any = await db.query(
            `SELECT COALESCE(SUM(total_amount), 0) as total
       FROM bookings
       WHERE kos_id IN (SELECT id FROM kosan WHERE owner_id = ?)
       AND status IN ('confirmed', 'completed')
       AND MONTH(created_at) = MONTH(CURDATE())
       AND YEAR(created_at) = YEAR(CURDATE())`,
            [req.user.id]
        );

        res.json({
            jumlahKos: kosCount[0].total,
            kosTersewa: rentedCount[0].total,
            pendapatanBulanIni: parseFloat(monthlyRevenue[0].total)
        });
    } catch (error) {
        console.error("Get pemilik dashboard stats error:", error);
        res.status(500).json({ message: "Gagal mengambil statistik dashboard" });
    }
};

/**
 * Get My Kos
 * Returns all kos owned by the logged-in pemilik
 */
export const getMyKos = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const [kos]: any = await db.query(
            `SELECT 
        k.*,
        GROUP_CONCAT(f.id) as facility_ids,
        GROUP_CONCAT(f.name) as facility_names,
        GROUP_CONCAT(f.icon) as facility_icons
      FROM kosan k
      LEFT JOIN kos_facilities kf ON k.id = kf.kos_id
      LEFT JOIN facilities f ON kf.facility_id = f.id
      WHERE k.owner_id = ?
      GROUP BY k.id
      ORDER BY k.created_at DESC`,
            [req.user.id]
        );

        // Format facilities as array
        const formattedKos = kos.map((k: any) => ({
            ...k,
            facilities: k.facility_ids ? k.facility_ids.split(',').map((id: string, index: number) => ({
                id: parseInt(id),
                name: k.facility_names.split(',')[index],
                icon: k.facility_icons.split(',')[index]
            })) : []
        }));

        res.json({ kos: formattedKos });
    } catch (error) {
        console.error("Get my kos error:", error);
        res.status(500).json({ message: "Gagal mengambil data kos" });
    }
};

/**
 * Create Kos with Facilities
 */
export const createKos = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { nama, alamat, harga, deskripsi, jenis, facilities, whatsapp } = req.body;
        const foto = req.file?.filename;

        if (!nama || !alamat || !harga || !jenis) {
            return res.status(400).json({
                message: "Nama, alamat, harga, dan jenis wajib diisi"
            });
        }

        // Insert kos
        const [result]: any = await db.query(
            `INSERT INTO kosan (owner_id, nama, alamat, harga, deskripsi, foto, jenis, whatsapp) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [req.user.id, nama, alamat, harga, deskripsi || null, foto || null, jenis, whatsapp || null]
        );

        const kosId = result.insertId;

        // Insert facilities if provided
        if (facilities && Array.isArray(facilities) && facilities.length > 0) {
            const facilityValues = facilities.map((facilityId: number) => [kosId, facilityId]);
            await db.query(
                "INSERT INTO kos_facilities (kos_id, facility_id) VALUES ?",
                [facilityValues]
            );
        }

        res.status(201).json({
            message: "Kos berhasil ditambahkan",
            kosId
        });
    } catch (error) {
        console.error("Create kos error:", error);
        res.status(500).json({ message: "Gagal menambahkan kos" });
    }
};

/**
 * Update Kos with Facilities
 */
export const updateKos = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { id } = req.params;
        const { nama, alamat, harga, deskripsi, jenis, facilities, whatsapp } = req.body;

        // Check if kos belongs to this owner
        const [existing]: any = await db.query(
            "SELECT id FROM kosan WHERE id = ? AND owner_id = ?",
            [id, req.user.id]
        );

        if (!existing.length) {
            return res.status(404).json({
                message: "Kos tidak ditemukan atau Anda tidak memiliki akses"
            });
        }

        // Update kos
        await db.query(
            `UPDATE kosan 
       SET nama = ?, alamat = ?, harga = ?, deskripsi = ?, jenis = ?, whatsapp = ?
       WHERE id = ?`,
            [nama, alamat, harga, deskripsi, jenis, whatsapp, id]
        );

        // Update facilities
        if (facilities && Array.isArray(facilities)) {
            // Delete old facilities
            await db.query("DELETE FROM kos_facilities WHERE kos_id = ?", [id]);

            // Insert new facilities
            if (facilities.length > 0) {
                const facilityValues = facilities.map((facilityId: number) => [id, facilityId]);
                await db.query(
                    "INSERT INTO kos_facilities (kos_id, facility_id) VALUES ?",
                    [facilityValues]
                );
            }
        }

        res.json({ message: "Kos berhasil diupdate" });
    } catch (error) {
        console.error("Update kos error:", error);
        res.status(500).json({ message: "Gagal mengupdate kos" });
    }
};

/**
 * Delete Kos
 */
export const deleteKos = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { id } = req.params;

        // Check if kos belongs to this owner
        const [existing]: any = await db.query(
            "SELECT id FROM kosan WHERE id = ? AND owner_id = ?",
            [id, req.user.id]
        );

        if (!existing.length) {
            return res.status(404).json({
                message: "Kos tidak ditemukan atau Anda tidak memiliki akses"
            });
        }

        // Delete kos (facilities will be deleted automatically due to CASCADE)
        await db.query("DELETE FROM kosan WHERE id = ?", [id]);

        res.json({ message: "Kos berhasil dihapus" });
    } catch (error) {
        console.error("Delete kos error:", error);
        res.status(500).json({ message: "Gagal menghapus kos" });
    }
};

/**
 * Get My Transactions
 * Returns transaction history for owner's kos
 */
export const getMyTransactions = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const [transactions] = await db.query(
            `SELECT 
        b.id,
        b.start_date,
        b.end_date,
        b.total_amount,
        b.status,
        b.created_at,
        k.nama as kos_name,
        k.alamat as kos_address,
        u.name as penyewa_name,
        u.email as penyewa_email,
        u.phone as penyewa_phone
      FROM bookings b
      JOIN kosan k ON b.kos_id = k.id
      JOIN users u ON b.user_id = u.id
      WHERE k.owner_id = ?
      ORDER BY b.created_at DESC`,
            [req.user.id]
        );

        res.json({ transactions });
    } catch (error) {
        console.error("Get my transactions error:", error);
        res.status(500).json({ message: "Gagal mengambil data transaksi" });
    }
};
