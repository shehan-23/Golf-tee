import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function AccountScreen() {
  const router = useRouter();
  const handleLogout = async () => {
    // Clear user data from AsyncStorage and navigate to login
    try {
      const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
      await AsyncStorage.clear();
      router.replace('/login');
    } catch (error) {
      console.error('Logout error:', error);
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
          position: 'absolute',
          right: 0,
          bottom: 0,
        }}
      />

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
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>Account</Text>
            <Text style={styles.subtitle}>Manage your account and settings</Text>
            <View style={{ width: '100%', marginTop: 18 }}>
              {/* Profile */}
              <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/profile')}>
                <View style={styles.optionRow}>
                  <Ionicons name="person" size={22} color="#0F7C6D" style={styles.optionIcon} />
                  <Text style={styles.optionText}>Profile</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#bbb" />
              </TouchableOpacity>
              {/* Help & Support */}
              <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/help' as any)}>
                <View style={styles.optionRow}>
                  <Ionicons name="help-circle" size={22} color="#0F7C6D" style={styles.optionIcon} />
                  <Text style={styles.optionText}>Help & Support</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#bbb" />
              </TouchableOpacity>
              {/* About Us */}
              <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/about' as any)}>
                <View style={styles.optionRow}>
                  <Ionicons name="information-circle" size={22} color="#0F7C6D" style={styles.optionIcon} />
                  <Text style={styles.optionText}>About Us</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#bbb" />
              </TouchableOpacity>
              {/* Privacy */}
              <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/privacy' as any)}>
                <View style={styles.optionRow}>
                  <Ionicons name="lock-closed" size={22} color="#0F7C6D" style={styles.optionIcon} />
                  <Text style={styles.optionText}>Privacy</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#bbb" />
              </TouchableOpacity>
              {/* Change Password */}
              <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/setpassword')}>
                <View style={styles.optionRow}>
                  <Ionicons name="key" size={22} color="#0F7C6D" style={styles.optionIcon} />
                  <Text style={styles.optionText}>Change Password</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#bbb" />
              </TouchableOpacity>
              {/* Log Out */}
              <TouchableOpacity style={styles.optionCard} onPress={handleLogout}>
                <View style={styles.optionRow}>
                  <Ionicons name="log-out" size={22} color="#e74c3c" style={styles.optionIcon} />
                  <Text style={[styles.optionText, { color: '#e74c3c' }]}>Log Out</Text>
                </View>
              </TouchableOpacity>
              {/* Delete Account */}
              <TouchableOpacity style={styles.optionCard} onPress={() => {/* TODO: Add delete account logic */}}>
                <View style={styles.optionRow}>
                  <Ionicons name="trash" size={22} color="#e74c3c" style={styles.optionIcon} />
                  <Text style={[styles.optionText, { color: '#e74c3c' }]}>Delete Account</Text>
                </View>
              </TouchableOpacity>
            </View>
            {/* Social Media Follow Section */}
            <View style={styles.socialSection}>
              <Text style={styles.socialTitle}>Follow us</Text>
              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialIcon} onPress={() => {}}>
                  <Ionicons name="logo-facebook" size={28} color="#1877F3" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon} onPress={() => {}}>
                  <Ionicons name="logo-instagram" size={28} color="#E4405F" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon} onPress={() => {}}>
                  <Ionicons name="logo-twitter" size={28} color="#1DA1F2" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  socialSection: {
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F7C6D',
    marginBottom: 8,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
  },
  socialIcon: {
    marginHorizontal: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    elevation: 1,
  },
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    marginRight: 14,
  },
  optionText: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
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
  },
});
