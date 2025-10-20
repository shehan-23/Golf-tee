import jwt from 'jsonwebtoken';
import supabase from '../config/supabaseClient.js';
import { sendEmail } from '../services/emailService.js';
import { generateOTP, saveOTP, verifyOTP } from '../services/otpService.js';


const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const ACCESS_EXPIRES = process.env.ACCESS_TOKEN_EXPIRES || '15m';
const REFRESH_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES || '7d';


// ---------------------------
// REQUEST OTP
// ---------------------------
export const requestOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const normalizedEmail = String(email).trim().toLowerCase();
    const otp = generateOTP();

    await saveOTP(normalizedEmail, otp);
    // Send email in the background so we don't block the response
    sendEmail(normalizedEmail, 'Your OTP Code', `Your OTP is: ${otp}`)
      .catch((err) => console.error('Background email send failed:', err?.message || err));

    const payload = { message: 'OTP sent successfully' };
    if (process.env.EXPOSE_OTP === 'true') {
      payload.otp = otp;
    }
    res.json(payload);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------
// VERIFY OTP & LOGIN
// ---------------------------
export const verifyOTPCode = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: 'Email and OTP are required' });

    const normalizedEmail = String(email).trim().toLowerCase();
    const { valid, message } = await verifyOTP(normalizedEmail, otp);
    if (!valid) return res.status(400).json({ error: message });

    const { data: user, error: fetchErr } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (fetchErr) return res.status(500).json({ error: 'Database error' });
    if (!user) return res.status(400).json({ error: 'Please register first' });

    // Update verification status
    if (user.isverified === false) {
      const { error: updateErr } = await supabase
        .from('users')
        .update({ isverified: true })
        .eq('id', user.id);
      if (updateErr) return res.status(500).json({ error: 'Failed to update verification status' });
    }

    // Generate tokens
    const accessToken = jwt.sign({ id: user.id, email: normalizedEmail }, JWT_SECRET, {
      expiresIn: ACCESS_EXPIRES,
    });
    const refreshToken = jwt.sign({ id: user.id, email: normalizedEmail }, JWT_REFRESH_SECRET, {
      expiresIn: REFRESH_EXPIRES,
    });

    await supabase.from('users').update({ refresh_token: refreshToken }).eq('id', user.id);

    const safeUser = {
      id: user.id,
      email: normalizedEmail,
      name: user.name,
      role: user.role,
      isverified: true,
    };

    res.json({ message: 'OTP verified successfully', accessToken, refreshToken, user: safeUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------
// REFRESH TOKEN
// ---------------------------
export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ error: 'Refresh token is required' });

    const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    const { data: user } = await supabase.from('users').select('*').eq('id', payload.id).single();

    if (!user || user.refresh_token !== refreshToken) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    const newAccessToken = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: ACCESS_EXPIRES,
    });

    res.json({ accessToken: newAccessToken });
  } catch {
    res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
};