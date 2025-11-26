import supabase from '../config/supabaseClient.js';
import { sendEmail } from '../services/emailService.js';

// ==============================
// Create Booking
// ==============================
export const createBooking = async (req, res) => {
  try {
    // Authentication check
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const {
      golfcourt,        // <-- receiving court name from frontend
      date,
      time,
      players_count,
      non_players_count,
      duration_minutes,
      status,
      payment_status
    } = req.body;

    if (!golfcourt || !date || !time) {
      return res.status(400).json({ error: 'Missing required fields: golfcourt, date, time' });
    }

    // Get golf court ID from database by name
    const { data: court, error: courtError } = await supabase
      .from('golf_courts')
      .select('id, court_name')
      .eq('court_name', golfcourt)
      .single();

    if (courtError || !court) {
      return res.status(400).json({ error: 'Invalid golf court name' });
    }

    // Check for duplicate booking
    const { data: existing } = await supabase
      .from('bookings')
      .select('id')
      .eq('golfcourt_id', court.id)
      .eq('date', date)
      .eq('time', time)
      .maybeSingle();

    if (existing) {
      return res.status(409).json({ error: 'This time slot is already booked' });
    }

    // Insert booking
    const { data, error: bookingError } = await supabase
      .from('bookings')
      .insert([
        {
          user_id: req.user.id,
          golfcourt_id: court.id,
          court_name: court.court_name,
          date,
          time,
          players_count: players_count || 1,
          non_players_count: non_players_count || 0,
          duration_minutes: duration_minutes || 60,
          status: status || 'Pending',
          payment_status: payment_status || 'Unpaid'
        }
      ])
      .select();

    if (bookingError) {
      console.error('❌ Booking insert failed:', bookingError);
      return res.status(500).json({ error: 'Failed to create booking' });
    }

    // Create in-app notification (non-blocking)
    try {
      const title = 'Booking Created';
      const message = `Your booking on ${date} at ${time} for ${court.court_name} has been created.`;
      await supabase
        .from('notifications')
        .insert([{ user_id: req.user.id, title, message, read: false }]);
    } catch (notifErr) {
      console.error('❌ Notification create failed:', notifErr);
      // Do not fail the booking response if notification insertion fails
    }

    // Send confirmation email with PDF
    try {
      // Dynamically import the PDF generator
      const { generateAndEmailBookingPDF } = await import('./generatePDF.js');
      // Simulate req/res for PDF generator
      await generateAndEmailBookingPDF({
        params: { id: data[0].id },
        user: req.user
      }, {
        json: (result) => console.log('PDF email result:', result),
        status: (code) => ({ json: (result) => console.log('PDF email error:', code, result) })
      });
    } catch (emailErr) {
      console.error('❌ PDF Email send failed:', emailErr);
    }

    res.status(201).json({
      message: 'Booking created successfully',
      booking: data[0]
    });

  } catch (err) {
    console.error('❌ Booking failed:', err);
    res.status(500).json({ error: err?.message ?? 'Unknown error' });
  }
};

// ==============================
// Get User's Bookings
// ==============================
export const getBookings = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const user_id = req.user.id;

    // Fetch the requesting user's role to allow admin users to view all bookings
    const { data: userRow, error: userErr } = await supabase
      .from('users')
      .select('id, role')
      .eq('id', user_id)
      .maybeSingle();

    if (userErr) {
      console.error('Failed to fetch user role:', userErr);
      return res.status(500).json({ error: 'Failed to verify user role' });
    }

    const isAdmin = userRow && userRow.role && String(userRow.role).toLowerCase() === 'admin';

    let query = supabase
      .from('bookings')
      .select(`
        id,
        date,
        time,
        players_count,
        non_players_count,
        duration_minutes,
        status,
        payment_status,
        court_name,
        golfcourt_id,
        user_id,
        users (id, name, email, phoneNumber),
        golf_courts (
          id,
          court_name
        )
      `)
      .order('date', { ascending: false });

    if (!isAdmin) {
      query = query.eq('user_id', user_id);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.status(200).json({ message: 'Bookings fetched successfully', bookings: data });
  } catch (err) {
    console.error('❌ Fetch bookings failed:', err);
    res.status(400).json({ error: err.message });
  }
};

// ==============================
// Cancel Booking
// ==============================
export const cancelBooking = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const bookingId = req.params.id;
    if (!bookingId) {
      return res.status(400).json({ error: 'Missing booking id' });
    }

    const user_id = req.user.id;

    const { data, error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', bookingId)
      .eq('user_id', user_id)
      .select();

    if (error) {
      console.error('❌ Cancel booking failed:', error);
      return res.status(500).json({ error: 'Failed to cancel booking' });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Send cancellation email
    try {
      await sendEmail(
        req.user.email,
        'Booking Cancelled',
        `Hi ${req.user.name || 'User'}, your booking on ${data[0].date} at ${data[0].time} for ${data[0].court_name} has been cancelled.`
      );
    } catch (emailErr) {
      console.error('❌ Email send failed:', emailErr);
    }

    res.json({ message: 'Booking cancelled successfully', deleted: data[0] });

  } catch (err) {
    console.error('❌ Cancel booking failed:', err);
    res.status(500).json({ error: err?.message ?? 'Unknown error' });
  }
};
