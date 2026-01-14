import { Request, Response } from "express";
import db from "../config/db";

/**
 * Get All Kosan (Public)
 * Returns kosan with facilities included
 */
export const getAllKosan = async (req: Request, res: Response) => {
  try {
    const { jenis, minHarga, maxHarga, search } = req.query;

    let query = `
      SELECT 
        k.*,
        GROUP_CONCAT(DISTINCT f.id) as facility_ids,
        GROUP_CONCAT(DISTINCT f.name) as facility_names,
        GROUP_CONCAT(DISTINCT f.icon) as facility_icons,
        u.name as owner_name,
        u.phone as owner_phone
      FROM kosan k
      LEFT JOIN kos_facilities kf ON k.id = kf.kos_id
      LEFT JOIN facilities f ON kf.facility_id = f.id
      LEFT JOIN users u ON k.owner_id = u.id
      WHERE 1=1
    `;
    const params: any[] = [];

    // Filter by jenis
    if (jenis && ["Putra", "Putri", "Campur"].includes(jenis as string)) {
      query += " AND k.jenis = ?";
      params.push(jenis);
    }

    // Filter by price range
    if (minHarga) {
      query += " AND k.harga >= ?";
      params.push(minHarga);
    }
    if (maxHarga) {
      query += " AND k.harga <= ?";
      params.push(maxHarga);
    }

    // Search by name or address
    if (search) {
      query += " AND (k.nama LIKE ? OR k.alamat LIKE ?)";
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
    }

    query += " GROUP BY k.id ORDER BY k.created_at DESC";

    const [data]: any = await db.query(query, params);

    // Format facilities as array
    const formattedData = data.map((kos: any) => ({
      ...kos,
      facilities: kos.facility_ids ? kos.facility_ids.split(',').map((id: string, index: number) => ({
        id: parseInt(id),
        name: kos.facility_names.split(',')[index],
        icon: kos.facility_icons.split(',')[index]
      })) : [],
      // Remove the concatenated strings from response
      facility_ids: undefined,
      facility_names: undefined,
      facility_icons: undefined
    }));

    res.json(formattedData);
  } catch (error) {
    console.error("Get all kosan error:", error);
    res.status(500).json({ message: "Gagal mengambil data kosan" });
  }
};

/**
 * Get Single Kosan by ID (Public)
 */
export const getKosanById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const [data]: any = await db.query(
      `SELECT 
        k.*,
        GROUP_CONCAT(DISTINCT f.id) as facility_ids,
        GROUP_CONCAT(DISTINCT f.name) as facility_names,
        GROUP_CONCAT(DISTINCT f.icon) as facility_icons,
        u.name as owner_name,
        u.phone as owner_phone,
        u.email as owner_email
      FROM kosan k
      LEFT JOIN kos_facilities kf ON k.id = kf.kos_id
      LEFT JOIN facilities f ON kf.facility_id = f.id
      LEFT JOIN users u ON k.owner_id = u.id
      WHERE k.id = ?
      GROUP BY k.id`,
      [id]
    );

    if (!data.length) {
      return res.status(404).json({ message: "Kosan tidak ditemukan" });
    }

    const kos = data[0];
    const formattedKos = {
      ...kos,
      facilities: kos.facility_ids ? kos.facility_ids.split(',').map((id: string, index: number) => ({
        id: parseInt(id),
        name: kos.facility_names.split(',')[index],
        icon: kos.facility_icons.split(',')[index]
      })) : [],
      facility_ids: undefined,
      facility_names: undefined,
      facility_icons: undefined
    };

    res.json(formattedKos);
  } catch (error) {
    console.error("Get kosan by id error:", error);
    res.status(500).json({ message: "Gagal mengambil data kosan" });
  }
};

/**
 * Create Kosan (Admin only - legacy endpoint)
 * @deprecated Use /api/pemilik/kos instead
 */
export const createKosan = async (req: Request, res: Response) => {
  try {
    const { nama, alamat, harga, deskripsi, jenis, facilities, whatsapp, owner_id } = req.body;
    const foto = req.file?.filename;

    if (!nama || !alamat || !harga || !jenis) {
      return res.status(400).json({
        message: "Nama, alamat, harga, dan jenis wajib diisi"
      });
    }

    // Insert kosan
    const [result]: any = await db.query(
      "INSERT INTO kosan (owner_id, nama, alamat, harga, deskripsi, foto, jenis, whatsapp) VALUES (?,?,?,?,?,?,?,?)",
      [owner_id || null, nama, alamat, harga, deskripsi || null, foto || null, jenis, whatsapp || null]
    );

    const kosId = result.insertId;

    // Insert facilities if provided as array
    if (facilities && Array.isArray(facilities) && facilities.length > 0) {
      const facilityValues = facilities.map((facilityId: number) => [kosId, facilityId]);
      await db.query(
        "INSERT INTO kos_facilities (kos_id, facility_id) VALUES ?",
        [facilityValues]
      );
    }

    res.json({ message: "Kosan berhasil ditambahkan", kosId });
  } catch (error) {
    console.error("Create kosan error:", error);
    res.status(500).json({ message: "Gagal menambahkan kosan" });
  }
};

/**
 * Update Kosan (Admin only - legacy endpoint)
 * @deprecated Use /api/pemilik/kos/:id instead
 */
export const updateKosan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nama, alamat, harga, deskripsi, jenis, facilities, whatsapp } = req.body;

    // Update kosan
    await db.query(
      "UPDATE kosan SET nama=?, alamat=?, harga=?, deskripsi=?, jenis=?, whatsapp=? WHERE id=?",
      [nama, alamat, harga, deskripsi, jenis, whatsapp, id]
    );

    // Update facilities if provided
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

    res.json({ message: "Kosan berhasil diupdate" });
  } catch (error) {
    console.error("Update kosan error:", error);
    res.status(500).json({ message: "Gagal mengupdate kosan" });
  }
};

/**
 * Delete Kosan (Admin only - legacy endpoint)
 * @deprecated Use /api/pemilik/kos/:id instead
 */
export const deleteKosan = async (req: Request, res: Response) => {
  try {
    await db.query("DELETE FROM kosan WHERE id=?", [req.params.id]);
    res.json({ message: "Kosan berhasil dihapus" });
  } catch (error) {
    console.error("Delete kosan error:", error);
    res.status(500).json({ message: "Gagal menghapus kosan" });
  }
};