import { Router } from "express";
import {
    getDashboardStats,
    getMyKos,
    createKos,
    updateKos,
    deleteKos,
    getMyTransactions
} from "../controllers/pemilik.controller";
import multer from "multer";
import path from "path";

const router = Router();

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

const upload = multer({ storage });

// Dashboard
router.get("/dashboard/stats", getDashboardStats);

// Kos Management
router.get("/kos", getMyKos);
router.post("/kos", upload.single("foto"), createKos);
router.put("/kos/:id", updateKos);
router.delete("/kos/:id", deleteKos);

// Transactions
router.get("/transactions", getMyTransactions);

export default router;
