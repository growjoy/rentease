import { Request, Response } from "express";
import db from "../config/db";

/**
 * Get Penyewa Dashboard
 * Returns favorites, recommendations, and booking history
 */
export const getDashboard = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // Get user's booking history
        const [bookings]: any = await db.query(
            `SELECT 
        b.id,
        b.start_date,
        b.end_date,
        b.total_amount,
        b.status,
        b.created_at,
        k.nama as kos_name,
        k.alamat as kos_address,
        k.foto as kos_photo
      FROM bookings b
      JOIN kosan k ON b.kos_id = k.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC
      LIMIT 5`,
            [req.user.id]
        );

        // Get recommended kos (simple: most booked kos)
        const [recommendations]: any = await db.query(
            `SELECT 
        k.id,
        k.nama,
        k.alamat,
        k.harga,
        k.jenis,
        k.foto,
        k.deskripsi,
        COUNT(b.id) as booking_count
      FROM kosan k
      LEFT JOIN bookings b ON k.id = b.kos_id
      GROUP BY k.id
      ORDER BY booking_count DESC
      LIMIT 6`
        );

        res.json({
            recentBookings: bookings,
            recommendations
        });
    } catch (error) {
        console.error("Get penyewa dashboard error:", error);
        res.status(500).json({ message: "Gagal mengambil data dashboard" });
    }
};

/**
 * Create Booking
 */
export const createBooking = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { kos_id, start_date, end_date, total_amount } = req.body;

        if (!kos_id || !start_date || !end_date || !total_amount) {
            return res.status(400).json({
                message: "kos_id, start_date, end_date, dan total_amount wajib diisi"
            });
        }

        // Check if kos exists
        const [kosExists]: any = await db.query(
            "SELECT id FROM kosan WHERE id = ?",
            [kos_id]
        );

        if (!kosExists.length) {
            return res.status(404).json({ message: "Kos tidak ditemukan" });
        }

        // Create booking
        const [result]: any = await db.query(
            `INSERT INTO bookings (user_id, kos_id, start_date, end_date, total_amount, status) 
       VALUES (?, ?, ?, ?, ?, 'pending')`,
            [req.user.id, kos_id, start_date, end_date, total_amount]
        );

        res.status(201).json({
            message: "Booking berhasil dibuat",
            bookingId: result.insertId
        });
    } catch (error) {
        console.error("Create booking error:", error);
        res.status(500).json({ message: "Gagal membuat booking" });
    }
};

/**
 * Get My Bookings
 */
export const getMyBookings = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const [bookings] = await db.query(
            `SELECT 
        b.id,
        b.start_date,
        b.end_date,
        b.total_amount,
        b.status,
        b.created_at,
        k.nama as kos_name,
        k.alamat as kos_address,
        k.foto as kos_photo,
        k.whatsapp as kos_whatsapp,
        u.name as owner_name,
        u.phone as owner_phone
      FROM bookings b
      JOIN kosan k ON b.kos_id = k.id
      LEFT JOIN users u ON k.owner_id = u.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC`,
            [req.user.id]
        );

        res.json({ bookings });
    } catch (error) {
        console.error("Get my bookings error:", error);
        res.status(500).json({ message: "Gagal mengambil data booking" });
    }
};

/**
 * Update Booking
 */
export const updateBooking = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { id } = req.params;
        const { start_date, end_date, total_amount } = req.body;

        // Check if booking belongs to user
        const [booking]: any = await db.query(
            "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (!booking.length) {
            return res.status(404).json({ message: "Booking tidak ditemukan" });
        }

        if (booking[0].status !== "pending") {
            return res.status(400).json({
                message: "Hanya booking dengan status pending yang bisa diubah"
            });
        }

        // Update booking
        await db.query(
            "UPDATE bookings SET start_date = ?, end_date = ?, total_amount = ? WHERE id = ?",
            [start_date, end_date, total_amount, id]
        );

        res.json({ message: "Booking berhasil diupdate" });
    } catch (error) {
        console.error("Update booking error:", error);
        res.status(500).json({ message: "Gagal mengupdate booking" });
    }
};

/**
 * Cancel Booking
 */
export const cancelBooking = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { id } = req.params;

        // Check if booking belongs to user
        const [booking]: any = await db.query(
            "SELECT id, status FROM bookings WHERE id = ? AND user_id = ?",
            [id, req.user.id]
        );

        if (!booking.length) {
            return res.status(404).json({ message: "Booking tidak ditemukan" });
        }

        if (booking[0].status === "completed" || booking[0].status === "cancelled") {
            return res.status(400).json({
                message: "Booking yang sudah selesai atau dibatalkan tidak bisa diubah"
            });
        }

        // Update status to cancelled
        await db.query(
            "UPDATE bookings SET status = 'cancelled' WHERE id = ?",
            [id]
        );

        res.json({ message: "Booking berhasil dibatalkan" });
    } catch (error) {
        console.error("Cancel booking error:", error);
        res.status(500).json({ message: "Gagal membatalkan booking" });
    }
};
