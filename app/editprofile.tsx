import { FontAwesome, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useContext, useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../constants/api';
import { COUNTRY_CODES } from '../constants/countryCodes';
import OptimizedImage from './components/OptimizedImage';

import { ProfilePicContext } from '../constants/ProfilePicContext';
const defaultPhoto = require('../assets/images/icon.png');

export default function EditProfileScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [handicap, setHandicap] = useState('');
  const [membership, setMembership] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+94');
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();
  const { width } = Dimensions.get('window');
  const { setProfilePic: setGlobalProfilePic } = useContext(ProfilePicContext);

  // Load user info on mount
  React.useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        setName(user.name || user.fullName || '');
        setPhone(user.phoneNumber || user.phone || '');
        setEmail(user.email || '');
        setHandicap(user.Handicap?.toString() || user.handicap?.toString() || '');
        setMembership(user.Membershipnumber || user.membership || '');
        setProfilePic(user.avatar_url || null);
        if (user.countryCode) setCountryCode(user.countryCode);
      }
    };
    loadUser();
  }, []);


  const handleAvatarPress = () => {
    setModalVisible(true);
  };

  // Update profile handler
  const handleUpdateProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      if (!token) {
        alert('You must be logged in to update your profile.');
        return;
      }
  const payload: any = {};
  if (name) payload.name = name;
  if (phone) payload.phoneNumber = phone;
  if (handicap !== '') payload.Handicap = isNaN(Number(handicap)) ? null : Number(handicap);
  if (membership !== '') payload.Membershipnumber = membership;
  if (profilePic) payload.avatar_url = profilePic;
  const res = await fetch(api('/api/users/profile'), {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to update profile');
      } else {
        // Save updated user info to AsyncStorage, including photo
        if (data.user) {
          const updatedUser = { ...data.user };
          if (profilePic) {
            updatedUser.avatar_url = profilePic;
            setGlobalProfilePic(profilePic); // Update global context
          }
          await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        }
        alert('Profile updated successfully!');
        router.push('/');
      }
    } catch (err) {
      alert('Network error');
    }
  };

  const handlePickImage = async () => {
    setModalVisible(false);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const newPhotoUri = result.assets[0].uri;
      setProfilePic(newPhotoUri);
      setGlobalProfilePic(newPhotoUri); // Update global context immediately
    }
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#e5e5e5' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <ScrollView contentContainerStyle={[styles.outerScroll, { paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#222" />
        </TouchableOpacity>
        {/* Top green curve */}
        <View style={{ position: 'absolute', top: 0, left: 0, width: width, height: 220, zIndex: 1 }} pointerEvents="none">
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
        </View>
        {/* Bottom green curve */}
        <View style={{ position: 'absolute', bottom: 0, right: 0, width: width, height: 120, zIndex: 1 }} pointerEvents="none">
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
        </View>
        <View style={[styles.formCard, { marginTop: 120, marginBottom: 40, zIndex: 2 }]}> 
          <Text style={styles.headerText}>Edit Profile</Text>
          <View style={styles.avatarRow}>
            <Pressable style={styles.avatarCircle} onPress={handleAvatarPress}>
              {profilePic && typeof profilePic === 'string' && (profilePic.startsWith('http') || profilePic.startsWith('file:')) ? (
                <OptimizedImage source={{ uri: profilePic }} placeholder={defaultPhoto} style={styles.profileImage} />
              ) : (
                <OptimizedImage source={defaultPhoto} placeholder={defaultPhoto} style={styles.profileImage} />
              )}
            </Pressable>
            
          </View>
          {/* Modal for profile pic actions */}
          <Modal
            visible={modalVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 16 }}>Profile Picture</Text>
                <TouchableOpacity style={styles.modalButton} onPress={() => { setModalVisible(false); if (profilePic) { setModalVisible(false); } }}>
                  <Text style={styles.modalButtonText}>View Profile Pic</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handlePickImage}>
                  <Text style={styles.modalButtonText}>Change Profile Pic</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalButton, { backgroundColor: '#eee' }]} onPress={() => setModalVisible(false)}>
                  <Text style={[styles.modalButtonText, { color: '#888' }]}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          <Text style={styles.infoLabel}>Edit your information</Text>
          <View style={styles.inputRow}>
            <Ionicons name="person-outline" size={22} color="#aaa" style={styles.inputIcon} />
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" placeholderTextColor="#aaa" />
          </View>
          <View style={styles.inputRow}>
            <FontAwesome name="lock" size={22} color="#aaa" style={styles.inputIcon} />
            <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone" keyboardType="phone-pad" placeholderTextColor="#aaa" />
          </View>
          {/* Change phone number section */}
          
          <View style={[styles.inputRow, { paddingHorizontal: 0 }]}> 
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Picker
                selectedValue={countryCode}
                style={{ width: 90, marginLeft: 8 }}
                onValueChange={(itemValue: string) => setCountryCode(itemValue)}
                dropdownIconColor="#aaa"
              >
                {COUNTRY_CODES.filter((item) => {
                  return !/�/.test(item.label) && /^\p{Emoji}/u.test(item.label.trim());
                }).map((item) => (
                  <Picker.Item key={item.code} label={item.label} value={item.code} />
                ))}
              </Picker>
              <Ionicons name="call-outline" size={22} color="#aaa" style={[styles.inputIcon, { marginLeft: 4 }]} />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="New phone number"
                keyboardType="phone-pad"
                value={newPhone}
                onChangeText={setNewPhone}
              />
            </View>
          </View>
          <View style={styles.inputRow}>
            <Ionicons name="at-outline" size={22} color="#aaa" style={styles.inputIcon} />
            <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" placeholderTextColor="#aaa" />
          </View>
          <View style={styles.inputRow}>
            <FontAwesome name="hashtag" size={22} color="#aaa" style={styles.inputIcon} />
            <TextInput style={styles.input} value={handicap} onChangeText={setHandicap} placeholder="Handicap number" placeholderTextColor="#aaa" />
          </View>
          <TouchableOpacity style={styles.confirmButton} onPress={handleUpdateProfile}>
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>
          {/* Logout and Delete Account buttons removed from edit profile page */}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute',
    top: 36,
    left: 18,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 20,
    padding: 4,
    elevation: 2,
  },
  outerScroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e5e5e5', paddingVertical: 24 },
  formCard: {
    width: '92%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
  },
  header: {},
  headerText: {
    color: '#222',
    fontSize: 28,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  avatarRow: { alignItems: 'center', marginBottom: 12 },
  avatarCircle: { borderWidth: 3, borderColor: '#43e97b', borderRadius: 40, padding: 4, marginBottom: 4, width: 80, height: 80, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: '#fff' },
  profileImage: { width: 72, height: 72, borderRadius: 36 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: 260,
    elevation: 8,
  },
  modalButton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#43e97b',
    marginBottom: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nameText: { fontWeight: 'bold', fontSize: 16, color: '#222', marginBottom: 4 },
  infoLabel: { fontSize: 15, color: '#222', marginBottom: 10, alignSelf: 'flex-start', marginLeft: 8 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#b2dfdb',
    paddingHorizontal: 16,
    marginBottom: 18,
    elevation: 0,
    width: '100%',
    height: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, color: '#222', fontWeight: '500' },
  confirmButton: {
    width: '100%',
    backgroundColor: '#f8f8f8',
    borderRadius: 16,
    alignItems: 'center',
    padding: 16,
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#b2dfdb',
    elevation: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  confirmText: { color: '#00994d', fontWeight: 'bold', fontSize: 20 },
});
