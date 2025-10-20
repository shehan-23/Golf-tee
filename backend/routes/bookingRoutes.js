import express from 'express';
import { cancelBooking, createBooking, getBookings } from '../controllers/bookingController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createBooking); // create booking
router.get('/', protect, getBookings);   // get user's bookings

router.delete('/cancel/:id',protect, cancelBooking);


export default router;

