import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// Update the import path to the correct relative location of countryCodes.ts
import { api, BASE_URL, fetchWithTimeout } from '../constants/api';
import { COUNTRY_CODES } from '../constants/countryCodes';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+94');
  const [handicap, setHandicap] = useState('');
  const [membership, setMembership] = useState('');
  const [gender, setGender] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { width } = Dimensions.get('window');

   // ---------- ADD THIS FUNCTION HERE ----------


  const handleRegister = async () => {
    if (loading) return;
    if (!email || !fullName || !password) {
      alert('Please fill all required fields.');
      return;
    }

    if (password.length < 5) {
      alert('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    try {
      console.log('Register -> BASE_URL:', BASE_URL);
      console.log('Register -> endpoint:', api('/api/users/register'));
      setLoading(true);
      const response = await fetchWithTimeout('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: fullName,
          password,
          phoneNumber: `${countryCode}${phone}`,
          Gender: gender,
          Handicap: handicap,
          Membershipnumber: membership,
        }),
      }, 15000);

      const data = await response.json();

      if (response.ok) {
        alert('Registration successful! OTP sent to your email.');
        router.replace({ pathname: '/otpscreen', params: { email } }); // navigate to OTP screen with email param
      } else {
        alert(data.error || data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Server connection failed.');
    } finally {
      setLoading(false);
    }
  };
  // -------------------------------------------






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
        <KeyboardAwareScrollView
          contentContainerStyle={styles.scrollContent}
          enableOnAndroid={true}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={20}
          enableAutomaticScroll={true}
        >
          <View style={styles.card}>
            <Text style={styles.title}>Sign Up</Text>
            <Text style={styles.subtitle}>Please sign up to continue.</Text>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="at-outline" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
            {/* Full Name Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput placeholder="Full name" style={styles.input} value={fullName} onChangeText={setFullName} />
            </View>
            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput
                placeholder="Password"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(v => !v)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color="#aaa" />
              </TouchableOpacity>
            </View>
            {/* Confirm Password Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput
                placeholder="Confirm Password"
                secureTextEntry={!showConfirmPassword}
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(v => !v)}>
                <Ionicons name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color="#aaa" />
              </TouchableOpacity>
            </View>
            {/* Handicap Number Input */}
            <View style={styles.inputContainer}>
              <FontAwesome name="hashtag" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput placeholder="Handicap Number" style={styles.input} value={handicap} onChangeText={setHandicap} keyboardType="numeric" />
            </View>
            {/* Gender Dropdown */}
            <View style={styles.inputContainer}>
              <FontAwesome name="venus-mars" size={22} color="#aaa" style={styles.inputIcon} />
              <Picker
                selectedValue={gender}
                style={[styles.input, { flex: 1, paddingVertical: 0 }]}
                onValueChange={(itemValue: string) => setGender(itemValue)}
                dropdownIconColor="#aaa"
              >
                <Picker.Item label="Select Gender" value="" color="#aaa" />
                <Picker.Item label="Male" value="male" />
                <Picker.Item label="Female" value="female" />
                <Picker.Item label="Other" value="other" />
              </Picker>
            </View>
            {/* Membership Number Input */}
            <View style={styles.inputContainer}>
              <FontAwesome name="id-card" size={22} color="#aaa" style={styles.inputIcon} />
              <TextInput placeholder="Membership Number" style={styles.input} value={membership} onChangeText={setMembership} />
            </View>
            {/* Phone Input with Country Code Dropdown */}
            <View style={styles.inputContainer}>
              <FontAwesome name="phone" size={22} color="#aaa" style={styles.inputIcon} />
              <Picker
                selectedValue={countryCode}
                style={{ width: 120, marginRight: 8 }}
                onValueChange={(itemValue: string) => setCountryCode(itemValue)}
                dropdownIconColor="#aaa"
              >
                {COUNTRY_CODES.filter((item: { code: string; label: string }) => {
                  // Remove entries with obviously corrupted label (contains replacement char or starts with non-flag)
                  return !/�/.test(item.label) && /^\p{Emoji}/u.test(item.label.trim());
                }).map((item: { code: string; label: string }) => (
                  <Picker.Item key={item.code} label={item.label} value={item.code} />
                ))}
              </Picker>
              <TextInput
                placeholder="Phone number"
                style={[styles.input, { flex: 1 }]}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity style={[styles.signUpButton, loading && { opacity: 0.6 }]} onPress={handleRegister} disabled={loading}>
              <FontAwesome name="arrow-right" size={20} color="#219653" style={{ marginRight: 8 }} />
              <Text style={styles.signUpButtonText}>{loading ? 'Signing Up...' : 'Sign Up'}</Text>
            </TouchableOpacity>

            <Text style={styles.loginText}>
              Already have an Account?{' '}
              <Text style={styles.loginLink} onPress={() => router.push('/login')}>Login</Text>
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
          </View>
  </KeyboardAwareScrollView>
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
  signUpButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    width: '80%'
  },
  signUpButtonText: { color: '#219653', fontWeight: 'bold', fontSize: 18 },
  loginText: { textAlign: 'center', color: '#222', marginBottom: 16 },
  loginLink: { color: '#219653', fontWeight: '500' },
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
