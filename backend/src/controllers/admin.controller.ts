import { Request, Response } from "express";
import db from "../config/db";

/**
 * Get Admin Dashboard Statistics
 * Returns: totalPenyewa, totalPemilikKos, totalPenjualan
 */
export const getDashboardStats = async (_req: Request, res: Response) => {
    try {
        // Count total penyewa
        const [penyewaCount]: any = await db.query(
            "SELECT COUNT(*) as total FROM users WHERE role = 'penyewa'"
        );

        // Count total pemilik kos
        const [pemilikCount]: any = await db.query(
            "SELECT COUNT(*) as total FROM users WHERE role = 'pemilikkos'"
        );

        // Sum total penjualan from bookings
        const [salesSum]: any = await db.query(
            "SELECT COALESCE(SUM(total_amount), 0) as total FROM bookings WHERE status IN ('confirmed', 'completed')"
        );

        res.json({
            totalPenyewa: penyewaCount[0].total,
            totalPemilikKos: pemilikCount[0].total,
            totalPenjualan: parseFloat(salesSum[0].total)
        });
    } catch (error) {
        console.error("Get dashboard stats error:", error);
        res.status(500).json({ message: "Gagal mengambil statistik dashboard" });
    }
};

/**
 * Get All Users with Pagination and Filter
 * Query params: page, limit, role, search
 */
export const getAllUsersWithFilter = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const role = req.query.role as string;
        const search = req.query.search as string;
        const offset = (page - 1) * limit;

        let query = "SELECT id, name, email, role, phone, address, created_at FROM users WHERE 1=1";
        let countQuery = "SELECT COUNT(*) as total FROM users WHERE 1=1";
        const params: any[] = [];
        const countParams: any[] = [];

        // Filter by role
        if (role && ["admin", "penyewa", "pemilikkos"].includes(role)) {
            query += " AND role = ?";
            countQuery += " AND role = ?";
            params.push(role);
            countParams.push(role);
        }

        // Search by name or email
        if (search) {
            query += " AND (name LIKE ? OR email LIKE ?)";
            countQuery += " AND (name LIKE ? OR email LIKE ?)";
            const searchPattern = `%${search}%`;
            params.push(searchPattern, searchPattern);
            countParams.push(searchPattern, searchPattern);
        }

        // Add pagination
        query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
        params.push(limit, offset);

        // Execute queries
        const [users] = await db.query(query, params);
        const [countResult]: any = await db.query(countQuery, countParams);

        const total = countResult[0].total;
        const totalPages = Math.ceil(total / limit);

        res.json({
            users,
            pagination: {
                page,
                limit,
                total,
                totalPages
            }
        });
    } catch (error) {
        console.error("Get users error:", error);
        res.status(500).json({ message: "Gagal mengambil data users" });
    }
};

/**
 * Update User Role
 * Admin can change any user's role
 */
export const updateUserRole = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!role || !["admin", "penyewa", "pemilikkos"].includes(role)) {
            return res.status(400).json({
                message: "Role harus salah satu dari: admin, penyewa, pemilikkos"
            });
        }

        // Check if user exists
        const [existing]: any = await db.query(
            "SELECT id FROM users WHERE id = ?",
            [id]
        );

        if (!existing.length) {
            return res.status(404).json({ message: "User tidak ditemukan" });
        }

        // Update role
        await db.query(
            "UPDATE users SET role = ? WHERE id = ?",
            [role, id]
        );

        res.json({ message: "Role user berhasil diupdate" });
    } catch (error) {
        console.error("Update user role error:", error);
        res.status(500).json({ message: "Gagal mengupdate role user" });
    }
};

/**
 * Get Transaction Reports
 * Query params: startDate, endDate, status
 */
export const getTransactionReports = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate, status } = req.query;

        let query = `
      SELECT 
        b.id,
        b.start_date,
        b.end_date,
        b.total_amount,
        b.status,
        b.created_at,
        u.name as penyewa_name,
        u.email as penyewa_email,
        k.nama as kos_name,
        k.alamat as kos_address
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN kosan k ON b.kos_id = k.id
      WHERE 1=1
    `;
        const params: any[] = [];

        // Filter by date range
        if (startDate) {
            query += " AND b.created_at >= ?";
            params.push(startDate);
        }
        if (endDate) {
            query += " AND b.created_at <= ?";
            params.push(endDate);
        }

        // Filter by status
        if (status && ["pending", "confirmed", "cancelled", "completed"].includes(status as string)) {
            query += " AND b.status = ?";
            params.push(status);
        }

        query += " ORDER BY b.created_at DESC";

        const [transactions] = await db.query(query, params);

        res.json({ transactions });
    } catch (error) {
        console.error("Get transaction reports error:", error);
        res.status(500).json({ message: "Gagal mengambil laporan transaksi" });
    }
};

/**
 * Get Financial Statistics
 * Returns monthly revenue data for the current year
 */
export const getFinancialStats = async (_req: Request, res: Response) => {
    try {
        const currentYear = new Date().getFullYear();

        const query = `
      SELECT 
        MONTH(created_at) as month,
        SUM(total_amount) as revenue,
        COUNT(*) as transaction_count
      FROM bookings
      WHERE YEAR(created_at) = ? AND status IN ('confirmed', 'completed')
      GROUP BY MONTH(created_at)
      ORDER BY month
    `;

        const [monthlyData]: any = await db.query(query, [currentYear]);

        // Fill in missing months with 0
        const monthlyRevenue = Array.from({ length: 12 }, (_, i) => {
            const monthData = monthlyData.find((d: any) => d.month === i + 1);
            return {
                month: i + 1,
                revenue: monthData ? parseFloat(monthData.revenue) : 0,
                transactionCount: monthData ? monthData.transaction_count : 0
            };
        });

        res.json({
            year: currentYear,
            monthlyRevenue
        });
    } catch (error) {
        console.error("Get financial stats error:", error);
        res.status(500).json({ message: "Gagal mengambil statistik keuangan" });
    }
};
