import { Router } from "express";
import {
    getDashboardStats,
    getAllUsersWithFilter,
    updateUserRole,
    getTransactionReports,
    getFinancialStats
} from "../controllers/admin.controller";
import { getAllFasilitas, createFasilitas, deleteFasilitas } from "../controllers/fasilitas.controller";
import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/user.controller";

const router = Router();

// Dashboard
router.get("/dashboard/stats", getDashboardStats);

// User Management
router.get("/users", getAllUsersWithFilter);
router.put("/users/:id/role", updateUserRole);

// Legacy user endpoints (kept for backward compatibility)
router.get("/users/all", getAllUsers);
router.post("/users/create", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

// Facilities Management
router.get("/facilities", getAllFasilitas);
router.post("/facilities", createFasilitas);
router.delete("/facilities/:id", deleteFasilitas);

// Legacy fasilitas endpoints (kept for backward compatibility)
router.get("/fasilitas", getAllFasilitas);
router.post("/fasilitas", createFasilitas);
router.delete("/fasilitas/:id", deleteFasilitas);

// Reports
router.get("/reports/transactions", getTransactionReports);
router.get("/reports/financial", getFinancialStats);

export default router;
