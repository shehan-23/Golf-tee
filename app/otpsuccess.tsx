import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useEffect } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OtpSuccessScreen() {
  const router = useRouter();
  const { width } = Dimensions.get('window');
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/setpassword');
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);
  return (
    <View style={styles.container}>
      {/* Top green curve */}
      <View style={{ position: 'absolute', top: 0, left: 0, width: width * 1.2, height: 220, zIndex: 1 }} pointerEvents="none">
        <View style={{
          width: width * 1.2,
          height: 220,
          borderBottomRightRadius: 220,
          borderBottomLeftRadius: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          position: 'absolute',
          left: -width * 0.1,
          top: 0,
          backgroundColor: '#2ec25fff',
        }} />
      </View>
      <View style={{ position: 'absolute', bottom: 0, right: 0, width: width * 0.7, height: 120, zIndex: 1 }} pointerEvents="none">
        <View style={{
          width: width * 0.7,
          height: 120,
          borderTopLeftRadius: 120,
          borderBottomRightRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: 0,
          position: 'absolute',
          right: 0,
          bottom: 0,
          backgroundColor: '#0F7C6D',
        }} />
      </View>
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
            <LottieView
              source={require('../assets/images/Success.json')}
              autoPlay
              loop={false}
              style={styles.shieldIcon}
            />
            <Text style={styles.title}>Verify success</Text>
            <Text style={styles.subtitle}>Please set new password to continue.</Text>
            <Text style={styles.nextTime}>Next time will create</Text>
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
  shieldIcon: {
    width: 100,
    height: 100,
    marginVertical: 32,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 8,
  },
  nextTime: {
    color: '#219653',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 32,
  },
});
