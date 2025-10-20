import express from 'express';
import { verifyOTPCode } from '../controllers/authController.js';
import {
  changePassword,
  deleteUser,
  getAllUsers,
  getUserById,
  getUserProfile,
  loginUser,
  registerUser,
  updateUserById,
  updateUserProfile
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// ==============================
// AUTH & USER REGISTRATION
// ==============================

// Register (creates unverified user + sends OTP)
router.post('/register', registerUser);

// Verify OTP (after user enters OTP)
router.post('/verify-otp', verifyOTPCode);

// Login (after verification)
router.post('/login', loginUser);

// ==============================
// USER PROFILE
// ==============================
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.put('/change-password', protect, changePassword);

// ==============================
// ADMIN FUNCTIONS
// ==============================
router.get('/', protect, getAllUsers); // List all users (admin only)
router.delete('/:id', protect, deleteUser); // Delete user by ID (admin only)
router.get('/:id', protect, getUserById); // Get user by ID (admin only)
router.put('/:id', protect, updateUserById); // Update user by ID (admin only)

export default router;
