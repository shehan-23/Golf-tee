import supabase from '../config/supabaseClient.js';

// Generate a random 6-digit OTP
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Save OTP to Supabase (always use UTC time)
export const saveOTP = async (email, otp) => {
  // Set expiry time (5 minutes from now in UTC)
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('otps') // ✅ correct table name
    .insert([{ email, otp_code: otp, expires_at: expiresAt }])
    .select();

   console.log('Saved OTP row:', data);

  if (error) throw error;
  return data;
};

// Verify OTP (compare in UTC)
export const verifyOTP = async (email, otp) => {
  const { data, error } = await supabase
    .from('otps')
    .select('*')
    .eq('email', email)
    .eq('otp_code', otp)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error || !data) {
    return { valid: false, message: 'Invalid OTP' };
  }

  // Always compare UTC timestamps
  const nowUTC = new Date().toISOString();
  const isExpired = data.expires_at < nowUTC;

  if (isExpired) {
    return { valid: false, message: 'OTP expired' };
  }

  return { valid: true, otpEntry: data, message: 'OTP verified' };
};
