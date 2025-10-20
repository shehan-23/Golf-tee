import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../constants/api';

const OTP_LENGTH = 6;

export default function OtpScreen() {
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const inputRefs = useRef<Record<number, TextInput | null>>({});
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string }>();
  const email = params.email as string | undefined;
  const { width } = Dimensions.get('window');
  // Estimate the inner width of the card: screen width - outer padding (24*2) - card padding (32*2)
  const OUTER_PADDING = 24; // from scrollContent
  const CARD_PADDING = 32;  // from styles.card
  const GAP = 6;            // tighter gap between inputs
  const innerWidth = Math.max(0, width - OUTER_PADDING * 2 - CARD_PADDING * 2);
  const inputSize = Math.max(30, Math.floor((innerWidth - GAP * (OTP_LENGTH - 1)) / OTP_LENGTH));

  const handleChange = (text: string, idx: number) => {
    if (/^\d?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[idx] = text;
      setOtp(newOtp);
      if (text && idx < OTP_LENGTH - 1) {
        inputRefs.current[idx + 1]?.focus();
      }
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      alert(`Please enter the ${OTP_LENGTH}-digit OTP`);
      return;
    }
    if (!email) {
      alert('Missing email for verification. Please register again.');
      router.replace('/register');
      return;
    }
    try {
      const res = await fetch(api('/api/users/verify-otp'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code })
      });
      const data = await res.json();
      if (res.ok) {
        alert('OTP verified! You can log in now.');
        router.replace('/login');
      } else {
        alert(data.error || data.message || 'OTP verification failed');
      }
    } catch (err) {
      console.error('Verify OTP error:', err);
      alert('Server connection failed');
    }
  };

  const handleResend = async () => {
    if (!email) {
      alert('Missing email to resend OTP. Please register again.');
      router.replace('/register');
      return;
    }
    try {
      const res = await fetch(api('/auth/request-otp'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        alert('OTP resent to your email');
      } else {
        alert(data.error || data.message || 'Failed to resend OTP');
      }
    } catch (err) {
      console.error('Resend OTP error:', err);
      alert('Server connection failed');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top green curve */}
      <LinearGradient
        colors={["#2ec25fff", "#0F7C6D"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: width * 1.2,
          height: 220,
          borderBottomRightRadius: 220,
          borderBottomLeftRadius: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          position: 'absolute',
          left: -width * 0.1,
          top: 0,
        }}
      />
      <LinearGradient
        colors={["#2ec25fff", "#0F7C6D"]}
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={{
          width: width * 0.7,
          height: 120,
          borderTopLeftRadius: 120,
          borderBottomRightRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: 0,
          position: 'absolute',
          right: 0,
          bottom: 0,
        }}
      />
      {/* White rounded overlay for bottom right corner */}


      {/* Floating back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <View style={styles.backCircle}>
          <Ionicons name="arrow-back" size={24} color="#34C759" />
        </View>
      </TouchableOpacity>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.title}>OTP Verification</Text>
            <Text style={styles.subtitle}>Enter your OTP code here.</Text>
            <View style={styles.otpRow}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  style={[styles.otpInput, { width: inputSize, height: inputSize, marginHorizontal: GAP / 2 }]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={text => handleChange(text, idx)}
                  textAlign="center"
                />
              ))}
            </View>
            <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
              <Text style={styles.verifyButtonText}>Verify OTP</Text>
            </TouchableOpacity>
            <Text style={styles.resendText}>I did not receive the code</Text>
            <TouchableOpacity style={styles.resendRow} onPress={handleResend}>
              <Text style={styles.resendLink}>Resend CODE </Text>
              <FontAwesome name="refresh" size={16} color="#219653" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  backButton: {
    position: 'absolute',
    top: 48,
    left: 24,
    zIndex: 2,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'transparent',
    elevation: 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 16,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  otpInput: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f8f8f8',
    marginHorizontal: 8,
    fontSize: 24,
    color: '#222',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
  },
  verifyButton: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    width: '80%',
  },
  verifyButtonText: { color: '#219653', fontWeight: 'bold', fontSize: 18 },
  resendText: { textAlign: 'center', color: '#888', marginBottom: 4 },
  resendRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  resendLink: { color: '#219653', fontWeight: '500', marginRight: 4 },
});
