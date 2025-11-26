import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import adminBookingRoutes from './routes/adminBookingRoutes.js';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import courtRoutes from './routes/courtRoutes.js';
import favoriteRoutes from './routes/favoriteRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger to aid debugging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// Handle invalid JSON payloads from clients (prevents uncaught SyntaxError from body-parser)
app.use((err, req, res, next) => {
  if (err && err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON received:', err.message);
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  next();
});

app.post('/test', (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: 'Request body is empty' });
  }
  console.log('Body:', req.body);
  res.json({ message: 'POST received', data: req.body });
});

// Health check endpoint to test connectivity from devices/browsers
app.get('/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// User routes
app.use('/api/users', userRoutes);
// Also support legacy/alternate prefix for clients expecting /user
app.use('/user', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/courts', courtRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/auth', authRoutes); // ✅ '/auth/request-otp' will now work
// Notifications API
app.use('/api/notifications', notificationRoutes);
// Legacy alias (if some clients call /notifications)
app.use('/notifications', notificationRoutes);
app.use('/api/bookings/admin', adminBookingRoutes);

const PORT = process.env.PORT || 5000;
console.log('Hello from backend');

// Start server and capture the server instance so we can listen for errors
const server = app.listen(PORT, '0.0.0.0', () => console.log(`✅ Server running on port ${PORT} (accessible on LAN)`));

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Global error handlers to capture unexpected crashes and log them
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // You may want to exit the process here in production after logging
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // You may want to exit the process here in production after logging
});

