import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import supabase from '../config/supabaseClient.js';
import { requestOTP } from './authController.js';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// ---------------------------
// REGISTER + REQUEST OTP
// ---------------------------
export const registerUser = async (req, res) => {
  try {
  const { name, email, password, role, Handicap, Gender, Membershipnumber, phoneNumber } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    // Check existing user
    const { data: existingUser, error: checkErr } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (checkErr) return res.status(500).json({ error: 'Database error during check' });

    if (existingUser) {
      if (existingUser.isverified === false) {
        // User exists but not verified → re-send OTP
        req.body.email = normalizedEmail;
        return await requestOTP(req, res);
      }
      return res.status(400).json({ error: 'User already exists and verified' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Make sure your users table has columns: name, email, password, role, is_verified
    const { data: newUser, error: insertErr } = await supabase
      .from('users')
      .insert([
        {
          name,
          email: normalizedEmail,
          password: hashedPassword,
          role: role || 'user',
          isverified: false,
          Handicap,
          Gender,
          Membershipnumber,
          phoneNumber,
        },
      ])
      .select()
      .single();

    if (insertErr) {
      console.error('Supabase insert error:', insertErr);
      return res.status(500).json({ error: insertErr.message || 'Failed to register user' });
    }

    // Trigger OTP sending
    req.body.email = normalizedEmail;
    return await requestOTP(req, res);
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------
// LOGIN USER
// ---------------------------
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Please provide email and password' });

    const normalizedEmail = email.trim().toLowerCase();

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (error) throw error;
    if (!user) return res.status(400).json({ error: 'User not found' });

    if (!user.isverified)
      return res.status(403).json({ error: 'Please verify your OTP before logging in' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '3h' });

    // Sanitize user (omit password) and include useful profile fields
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phoneNumber: user.phoneNumber ?? null,
      Membershipnumber: user.Membershipnumber ?? null,
      Handicap: user.Handicap ?? null,
      Gender: user.Gender ?? null,
      avatar_url: user.avatar_url ?? null,
      created_at: user.created_at,
    };

    res.json({ message: 'Login successful', token, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------
// GET LOGGED-IN USER PROFILE
// ---------------------------
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, phoneNumber, Membershipnumber, Handicap, Gender, avatar_url, created_at')
      .eq('id', userId)
      .single();

    if (error || !user) return res.status(404).json({ error: 'User not found' });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------
// UPDATE LOGGED-IN USER PROFILE
// ---------------------------
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, avatar_url, phoneNumber, Handicap, Gender, Membershipnumber } = req.body;

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (avatar_url !== undefined) updates.avatar_url = avatar_url;
    if (phoneNumber !== undefined) updates.phoneNumber = phoneNumber;
    if (Handicap !== undefined) updates.Handicap = Handicap;
    if (Gender !== undefined) updates.Gender = Gender;
    if (Membershipnumber !== undefined) updates.Membershipnumber = Membershipnumber;

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select('id, name, email, role, phoneNumber, Membershipnumber, Handicap, Gender, avatar_url, created_at');

    if (error) throw error;

    res.json({ message: 'Profile updated successfully', user: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------
// CHANGE PASSWORD (LOGGED-IN USER)
// ---------------------------
export const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ error: 'Old password and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters' });
    }

    // Get current user with password
    const { data: user, error: fetchError } = await supabase
      .from('users')
      .select('id, password')
      .eq('id', userId)
      .single();

    if (fetchError || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Verify old password
    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    const { error: updateError } = await supabase
      .from('users')
      .update({ password: hashedPassword })
      .eq('id', userId);

    if (updateError) {
      throw updateError;
    }

    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    console.error('Change password error:', err);
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------
// ADMIN FEATURES
// ---------------------------

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, role, phoneNumber, Membershipnumber, Handicap, Gender, created_at');

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET USER BY ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, phoneNumber, Membershipnumber, Handicap, Gender, created_at')
      .eq('id', id)
      .single();

    if (error || !user) return res.status(404).json({ error: 'User not found' });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE USER BY ID (ADMIN)
export const updateUserById = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

    const { id } = req.params;
    const { name, avatar_url, phoneNumber, Handicap, Gender, Membershipnumber, role } = req.body;

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (avatar_url !== undefined) updates.avatar_url = avatar_url;
    if (phoneNumber !== undefined) updates.phoneNumber = phoneNumber;
    if (Handicap !== undefined) updates.Handicap = Handicap;
    if (Gender !== undefined) updates.Gender = Gender;
    if (Membershipnumber !== undefined) updates.Membershipnumber = Membershipnumber;
    if (role !== undefined) updates.role = role;

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select('id, name, email, role, phoneNumber, Membershipnumber, Handicap, Gender, avatar_url, created_at');

    if (error || !data) return res.status(404).json({ error: 'User not found or update failed' });

    res.json({ message: 'User updated successfully', user: data[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE USER BY ID (ADMIN)
export const deleteUser = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });

    const { id } = req.params;
    const { data, error } = await supabase.from('users').delete().eq('id', id);

    if (error) return res.status(500).json({ error: error.message });

    res.json({ message: 'User deleted successfully', data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
