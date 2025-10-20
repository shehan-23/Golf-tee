import express from 'express';
import { refreshToken, requestOTP, verifyOTPCode } from '../controllers/authController.js';

const router = express.Router();

router.post('/request-otp', requestOTP);
router.post('/verify-otp', verifyOTPCode);
router.post('/refresh-token', refreshToken); 


export default router;
