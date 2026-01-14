import { Router } from "express";
import {
  getAllKosan,
  getKosanById,
  createKosan,
  updateKosan,
  deleteKosan
} from "../controllers/kosan.controller";
import { authAdmin } from "../middlewares/auth.middleware";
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

// Public routes
router.get("/", getAllKosan);
router.get("/:id", getKosanById);

// Admin routes (legacy - prefer using /api/pemilik/kos instead)
router.post("/", authAdmin, upload.single("foto"), createKosan);
router.put("/:id", authAdmin, updateKosan);
router.delete("/:id", authAdmin, deleteKosan);

export default router;