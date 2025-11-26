import supabase from '../config/supabaseClient.js';

// Get all notifications for logged-in user
export const getUserNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ notifications: data });
  } catch (err) {
    console.error('Error fetching notifications:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create a new notification for a user
export const createNotification = async (req, res) => {
  try {
    const { user_id, title, message } = req.body;
    const targetUserId = user_id || (req.user && req.user.id);

    if (!targetUserId || !title || !message) {
      return res.status(400).json({ error: 'user_id (or auth), title, and message are required' });
    }

    const { data, error } = await supabase
      .from('notifications')
  .insert([{ user_id: targetUserId, title, message, read: false }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ message: 'Notification created', notification: data });
  } catch (err) {
    console.error('Error creating notification:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Mark a notification as read
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user && req.user.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const { data, error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error || !data) return res.status(404).json({ error: 'Notification not found' });

    res.json({ message: 'Notification marked as read', notification: data });
  } catch (err) {
    console.error('Error marking notification as read:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};


// 🔔 Send notification to all users
export const createNotificationForAll = async (req, res) => {
  try {
    // Optional: only allow admins (you can check req.user.role === 'admin' if available)
    const { title, message } = req.body;

    if (!title || !message) {
      return res.status(400).json({ error: 'title and message are required' });
    }

    // 1️⃣ Fetch all users
    const { data: users, error: userError } = await supabase
      .from('users')
      .select('id');

    if (userError) throw userError;
    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'No users found' });
    }

    // 2️⃣ Prepare notifications for all users
    const notifications = users.map(user => ({
      user_id: user.id,
      title,
      message,
      read: false
    }));

    // 3️⃣ Insert all notifications at once
    const { error: insertError } = await supabase
      .from('notifications')
      .insert(notifications);

    if (insertError) throw insertError;

    res.status(201).json({
      message: `Notification sent to ${users.length} users`
    });
  } catch (err) {
    console.error('Error sending notifications to all users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 🏌️ Create and broadcast a Golf Event announcement to all users
export const createGolfEventAnnouncement = async (req, res) => {
  try {
    const { title, date, location, description, ctaText, ctaUrl } = req.body;

    if (!title || !date || !location || !description) {
      return res.status(400).json({ error: 'title, date, location, and description are required' });
    }

    // 1️⃣ Fetch all users
    const { data: users, error: userError } = await supabase
      .from('users')
      .select('id');

    if (userError) throw userError;
    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'No users found' });
    }

    // 2️⃣ Compose special message with simple pipe-delimited metadata
    // Format: EVENT|<date>|<location>|<description>|<ctaText>|<ctaUrl>
    const meta = [
      'EVENT',
      String(date),
      String(location),
      String(description),
      ctaText ? String(ctaText) : '',
      ctaUrl ? String(ctaUrl) : '',
    ].join('|');

    const prettyTitle = `🏌️ Golf Event: ${title}`;

    // 3️⃣ Insert notifications in bulk
    const payload = users.map((u) => ({ user_id: u.id, title: prettyTitle, message: meta, read: false }));

    const { error: insertError } = await supabase
      .from('notifications')
      .insert(payload);

    if (insertError) throw insertError;

    res.status(201).json({ message: `Event announcement sent to ${users.length} users` });
  } catch (err) {
    console.error('Error creating golf event announcement:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 🗑️ Delete a notification
export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user && req.user.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const { data, error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Notification not found' });

    res.json({ message: 'Notification deleted', id });
  } catch (err) {
    console.error('Error deleting notification:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};