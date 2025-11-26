import express from 'express';
import {
    createGolfEventAnnouncement,
    createNotification,
    createNotificationForAll,
    deleteNotification,
    getUserNotifications,
    markAsRead,
} from '../controllers/notificationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// ✅ Get all notifications for logged-in user
router.get('/', protect, getUserNotifications);

// ✅ Create a new notification (admin or system use)
router.post('/', protect, createNotification);

// ✅ Send a notification to all users (Admin use)
router.post('/broadcast', protect, createNotificationForAll);

// ✅ Send a Golf Event announcement to all users (Admin use)
router.post('/event', protect, createGolfEventAnnouncement);

// ✅ Mark a notification as read
router.put('/:id/read', protect, markAsRead);

// ✅ Delete a notification
router.delete('/:id', protect, deleteNotification);

export default router;
