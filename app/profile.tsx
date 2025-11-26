import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { api } from '../constants/api';
import { ProfilePicContext } from '../constants/ProfilePicContext';
import OptimizedImage from './components/OptimizedImage';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = React.useState<any | null>(null);
  const defaultPhoto = require('../assets/images/icon.png');
  const { profilePic, setProfilePic } = useContext(ProfilePicContext);

  React.useEffect(() => {
    const fetchProfile = async () => {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        setProfile(user);
        if (user.avatar_url) setProfilePic(user.avatar_url);
      } else {
        // Fallback: fetch from API if token exists
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
          try {
            const res = await fetch(api('/api/users/profile'), {
              headers: { Authorization: `Bearer ${token}` },
            });
            const j = await res.json();
            if (res.ok && j.user) {
              await AsyncStorage.setItem('user', JSON.stringify(j.user));
              setProfile(j.user);
              if (j.user.avatar_url) setProfilePic(j.user.avatar_url);
            } else {
              setProfile(null);
            }
          } catch {
            setProfile(null);
          }
        } else {
          setProfile(null);
        }
      }
    };
    fetchProfile();
  }, []);

  // Simple country code to name mapping (expand as needed)
  const countryCodeToName: Record<string, string> = {
    '+94': 'Sri Lanka',
    '+1': 'United States',
    '+44': 'United Kingdom',
    '+91': 'India',
    // Add more as needed
  };
  const countryName = profile?.countryCode ? (countryCodeToName[profile.countryCode] || profile.countryCode) : '';
  // Logout handler
  const handleLogout = async () => {
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('user');
    router.replace('/login');
  };

  // Delete account handler
  const handleDeleteAccount = async () => {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      const userData = await AsyncStorage.getItem('user');
      if (!token || !userData) {
        alert('You must be logged in to delete your account.');
        return;
      }
      const user = JSON.parse(userData);
      const userId = user.id;
      if (!userId) {
        alert('User ID not found.');
        return;
      }
          const res = await fetch(api(`/api/users/${userId}`), {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to delete account');
      } else {
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('user');
        alert('Account deleted successfully!');
        router.replace('/login');
      }
    } catch (err) {
      alert('Network error');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top green curve with white corner overlay */}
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
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            {/* Profile photo */}
            <View style={styles.profilePhotoWrapper}>
              <View style={styles.profilePhotoCircle}>
                <ProfilePhoto uri={profilePic} fallback={defaultPhoto} style={styles.profilePhoto} />
              </View>
              {/* Edit icon */}
              <TouchableOpacity
                style={styles.editIcon}
                onPress={() => router.push('/editprofile')}
                activeOpacity={0.7}
              >
                <Ionicons name="create-outline" size={22} color="#0F7C6D" />
              </TouchableOpacity>
            </View>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>All your registration info</Text>
            <View style={{ width: '100%', marginTop: 16 }}>
              <Text style={styles.infoLabel}>Full Name</Text>
              <Text style={styles.infoValue}>{profile?.name || profile?.fullName || ''}</Text>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{profile?.email || ''}</Text>
              <Text style={styles.infoLabel}>Handicap Number</Text>
              <Text style={styles.infoValue}>{profile?.Handicap ?? profile?.handicap ?? ''}</Text>
              <Text style={styles.infoLabel}>Gender</Text>
              <Text style={styles.infoValue}>{profile?.Gender ? (profile.Gender.charAt(0).toUpperCase() + profile.Gender.slice(1)) : (profile?.gender ? (profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1)) : '')}</Text>
              <Text style={styles.infoLabel}>Membership Number</Text>
              <Text style={styles.infoValue}>{profile?.Membershipnumber ?? profile?.membership ?? ''}</Text>
              <Text style={styles.infoLabel}>Country</Text>
              <Text style={styles.infoValue}>{countryName}</Text>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{profile?.phoneNumber ?? profile?.phone ?? ''}</Text>
            </View>
          </View>
          {/* Logout button removed from profile page */}
          {/* Delete Account Button */}
          <TouchableOpacity
            style={{
              backgroundColor: '#fff',
              borderRadius: 24,
              paddingVertical: 14,
              alignItems: 'center',
              marginTop: 16,
              elevation: 2,
              borderWidth: 1,
              borderColor: '#e0e0e0',
              width: '100%',
            }}
            onPress={handleDeleteAccount}
          >
            <Text style={{ color: '#b71c1c', fontWeight: 'bold', fontSize: 18 }}>Delete Account</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
// ...existing code...

const styles = StyleSheet.create({
  profilePhotoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    width: '100%',
  },
  profilePhotoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#e0f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    borderWidth: 2,
    borderColor: '#0F7C6D',
    position: 'relative',
  },
  profilePhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    resizeMode: 'cover',
  },
  editIcon: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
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
  infoLabel: {
    fontSize: 14,
    color: '#888',
    marginTop: 12,
  },
  infoValue: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
    marginBottom: 2,
  },
});

// Memoized profile photo component
type ProfilePhotoProps = { uri?: string | null; fallback: any; style?: any };
const ProfilePhoto = React.memo(function _ProfilePhoto({ uri, fallback, style }: ProfilePhotoProps) {
  const source = uri ? { uri } : fallback;
  return <OptimizedImage source={source} placeholder={fallback} style={style} />;
});

