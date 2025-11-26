
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { fetchWithTimeout } from '../constants/api';

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { width } = Dimensions.get('window');
  
  // Disable hardware back on Android to avoid navigating away from login
  useEffect(() => {
    const sub = (require('react-native') as any).BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub?.remove?.();
  }, []);

  // TEST: Check backend connectivity (kept inside component so imports remain at top)
  const testBackend = async () => {
    try {
      const { api } = require('../constants/api');
      const healthUrl = api('/health');
      console.log('Health URL:', healthUrl);
      const res = await fetch(healthUrl);
      const data = await res.json();
      alert('Backend health: ' + JSON.stringify(data));
    } catch (err: any) {
      alert('Health check failed: ' + (err?.message || String(err)));
    }
  };

  // ======================
  // LOGIN FUNCTION
  // ======================
const handleLogin = async () => {
  if (loading) return;

  if (!email || !password) {
    alert('Please enter both email and password.');
    return;
  }

  try {
    setLoading(true);

    const { api } = require('../constants/api');
    const loginUrl = api('/api/users/login');
    console.log('Login URL:', loginUrl);

    // Use only the path for fetchWithTimeout
    const response = await fetchWithTimeout('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }, 15000);

    const text = await response.text();
    console.log('Raw response:', text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('JSON parse error:', err);
      alert('Server returned invalid JSON. Check console.');
      return;
    }

    if (response.ok) {
      console.log('Login response:', data);

      // Store the actual token returned by your backend
      await AsyncStorage.setItem('accessToken', data.token);

      // Store user info for greeting; if missing, fetch profile as fallback
      if (data.user) {
        await AsyncStorage.setItem('user', JSON.stringify(data.user));
      } else {
        try {
          const profileRes = await fetchWithTimeout('/api/users/profile', {
            headers: { Authorization: `Bearer ${data.token}` },
          });
          const profileJson = await profileRes.json();
          if (profileRes.ok && profileJson.user) {
            await AsyncStorage.setItem('user', JSON.stringify(profileJson.user));
          }
        } catch {}
      }

      // Prepare a welcome message for the Home screen
      try {
        const userName = (data.user && (data.user.name || data.user.firstName)) || 'Golfer';
        await AsyncStorage.setItem('welcomeMessage', JSON.stringify({ name: userName, ts: Date.now() }));
      } catch {}
      console.log('Calling router.replace(/)');
      router.replace('/');
    } else {
      alert(data.error || data.message || 'Login failed');
      console.log('Login failed response:', data);
    }

  } catch (error) {
    console.error('Login error:', error);
    alert('Server connection failed');
  } finally {
    setLoading(false);
  }
};
//------------------------------------------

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
          position: 'absolute',
          right: 0,
          bottom: 0,
        }}
      />

      {/* Removed back button on login to prevent navigating away */}

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <KeyboardAwareScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 40 }]}
          enableOnAndroid={true}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={20}
          enableAutomaticScroll={true}
        >
          <View style={styles.card}>
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Please sign in to continue.</Text>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="at-outline" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput
                placeholder="Email"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <FontAwesome name="lock" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput
                placeholder="Password"
                style={styles.input}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={22}
                  color="#aaa"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#219653" />
              ) : (
                <Text style={styles.loginButtonText}>Login</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.registerText}>
              Don’t have an Account?{' '}
              <Text style={styles.registerLink} onPress={() => router.push('/register')}>
                Register.
              </Text>
            </Text>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.divider} />
            </View>

            {/* Google Button */}
            <TouchableOpacity style={styles.googleButton}>
              <FontAwesome name="google" size={24} color="#EA4335" style={styles.googleIcon} />
              <Text style={styles.googleButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* TEST: Backend Health Check Button - always at bottom */}
            <View style={{ width: '100%', alignItems: 'center', marginTop: 32 }}>
              <TouchableOpacity
                style={{
                  backgroundColor: '#E6FFF2',
                  borderRadius: 24,
                  borderWidth: 1,
                  borderColor: '#219653',
                  paddingVertical: 14,
                  paddingHorizontal: 24,
                  marginTop: 8,
                  width: '80%',
                  alignItems: 'center',
                }}
                onPress={testBackend}
              >
                <Text style={{ color: '#219653', fontWeight: 'bold', fontSize: 16 }}>
                  Test Backend Connectivity
                </Text>
              </TouchableOpacity>
            </View>
          </View>
  </KeyboardAwareScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

// =======================
// STYLES
// =======================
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, paddingVertical: 12 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 16 },
  forgotPasswordText: { color: '#219653', fontWeight: '500' },
  loginButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    width: '80%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  loginButtonText: { color: '#219653', fontWeight: 'bold', fontSize: 18 },
  registerText: { textAlign: 'center', color: '#222', marginBottom: 16 },
  registerLink: { color: '#219653', fontWeight: '500' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  divider: { flex: 1, height: 1, backgroundColor: '#ccc' },
  orText: { marginHorizontal: 8, color: '#888' },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingVertical: 12,
    justifyContent: 'center',
    elevation: 2,
    width: '100%',
  },
  googleIcon: { width: 24, height: 24, marginRight: 8 },
  googleButtonText: { color: '#222', fontWeight: '500', fontSize: 16 },
});
