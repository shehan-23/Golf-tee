import express from 'express';
import { createFavorite, deleteFavorite, fetchFavorites } from '../controllers/favoriteController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, fetchFavorites);
router.post('/', protect, createFavorite);
router.delete('/:courtId', protect, deleteFavorite);

export default router;
