import express from 'express';
import { cancelBooking, createBooking, getBookings } from '../controllers/bookingController.js';
import { generateAndEmailBookingPDF } from '../controllers/generatePDF.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/', protect, createBooking); // create booking
router.get('/', protect, getBookings);   // get user's bookings

router.delete('/cancel/:id',protect, cancelBooking);
router.get('/:id/pdf-email', protect, generateAndEmailBookingPDF);



export default router;

