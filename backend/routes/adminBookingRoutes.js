// routes/adminBookingRoutes.js
import express from 'express';
import { getAllBookings } from '../controllers/adminBookingController.js';

const router = express.Router();

// GET /api/bookings/admin/all
router.get('/all', getAllBookings);
router.get('/all', getAllBookings);

export default router;
