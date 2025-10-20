
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const HANDICAP_OPTIONS = Array.from({ length: 31 }, (_, i) => i);

export default function BookingStep1Screen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+94');
  const [handicap, setHandicap] = useState(0);
  const [membership, setMembership] = useState('');
  const router = useRouter();
  const { width } = Dimensions.get('window');


const handleNext = async () => {
  if (!firstName || !lastName || !email || !phone) {
    alert('Please fill all required fields.');
    return;
  }

  const token = await AsyncStorage.getItem('accessToken');
  if (!token) {
    alert('You must be logged in to book.');
    return;
  }

  const bookingData = {
    firstName,
    lastName,
    email,
    phone: countryCode + phone,
    handicap,
    membership
  };

  await AsyncStorage.setItem('bookingStep1', JSON.stringify(bookingData));

  // Navigate to Step 2
  router.push('/bookingstep2');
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
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.title}>Book Your Tee Time</Text>
            {/* Form fields */}
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="user" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholder="First Name"
                  placeholderTextColor="#aaa"
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="user" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={lastName}
                  onChangeText={setLastName}
                  placeholder="Last Name"
                  placeholderTextColor="#aaa"
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <Ionicons name="mail" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email"
                  placeholderTextColor="#aaa"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="phone" size={20} color="#aaa" style={styles.inputIcon} />
                <View style={styles.countryCodeWrapper}>
                  <View style={styles.pickerInnerWrapper}>
                    <Picker
                      selectedValue={countryCode}
                      onValueChange={setCountryCode}
                      style={styles.countryCodePicker}
                      itemStyle={styles.pickerItem}
                    >
                      <Picker.Item label="🇱🇰 +94" value="+94" />
                      <Picker.Item label="🇮🇳 +91" value="+91" />
                      <Picker.Item label="🇬🇧 +44" value="+44" />
                      <Picker.Item label="🇺🇸 +1" value="+1" />
                    </Picker>
                  </View>
                </View>
                <TextInput
                  style={[styles.input, { flex: 1, marginLeft: 4 }]}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Phone Number"
                  placeholderTextColor="#aaa"
                  keyboardType="phone-pad"
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="id-badge" size={20} color="#aaa" style={styles.inputIcon} />
                <View style={[styles.dropdownWrapper, { flex: 1, marginLeft: 4 }]}> 
                  <View style={styles.pickerInnerWrapper}>
                    <Picker
                      selectedValue={handicap}
                      onValueChange={itemValue => setHandicap(itemValue)}
                      style={styles.dropdown}
                      itemStyle={styles.pickerItem}
                    >
                      {HANDICAP_OPTIONS.map(num => (
                        <Picker.Item key={num} label={num.toString()} value={num} />
                      ))}
                    </Picker>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="address-card" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={membership}
                  onChangeText={setMembership}
                  placeholder="Membership Number"
                  placeholderTextColor="#aaa"
                />
              </View>
            </View>
           <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
  <Text style={styles.nextButtonText}>Next</Text>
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
    marginBottom: 24,
    color: '#222',
  },
  inputGroup: {
    width: '100%',
    marginBottom: 18,
    minHeight: 56,
    justifyContent: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    width: '100%',
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    borderWidth: 0,
    fontSize: 16,
    backgroundColor: 'transparent',
    color: '#222',
    height: 48,
    paddingVertical: 0,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCodeWrapper: {
    borderWidth: 1,
    borderColor: '#ffffffff',
    borderRadius: 8,
    backgroundColor: '#ffffffff',
    marginRight: 8,
    overflow: 'hidden',
    width: 100,
    height: 48,
    justifyContent: 'center',
  },
  pickerInnerWrapper: {
    flex: 1,
    justifyContent: 'center',
    height: 48,
  },
  countryCodePicker: {
    width: '100%',
    height: 48,
    color: '#222',
    backgroundColor: 'transparent',
  },
  dropdownWrapper: {
    borderWidth: 1,
    borderColor: '#ffffffff',
    borderRadius: 16,
    backgroundColor: '#ffffffff',
    overflow: 'hidden',
    height: 48,
    justifyContent: 'center',
  },
  dropdown: {
    width: '100%',
    height: 48,
    fontSize: 16,
    color: '#222',
    backgroundColor: 'transparent',
  },
  pickerItem: {
    height: 48,
    fontSize: 16,
    textAlignVertical: 'center',
  },
  nextButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    width: '100%',
  },
  nextButtonText: {
    color: '#0F7C6D',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
