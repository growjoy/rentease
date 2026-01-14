import { Router } from "express";
import {
    getDashboard,
    createBooking,
    getMyBookings,
    updateBooking,
    cancelBooking
} from "../controllers/penyewa.controller";

const router = Router();

// Dashboard
router.get("/dashboard", getDashboard);

// Bookings
router.get("/bookings", getMyBookings);
router.post("/bookings", createBooking);
router.put("/bookings/:id", updateBooking);
router.delete("/bookings/:id", cancelBooking);

export default router;
