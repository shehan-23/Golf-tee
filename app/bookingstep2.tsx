import { FontAwesome, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { createBooking } from '../constants/bookingApi';

const PLAYER_OPTIONS = [1, 2, 3, 4];
const NON_PLAYER_OPTIONS = [0, 1, 2, 3, 4];
const GOLFCOURT_OPTIONS = [
  { label: 'Royal Colombo Golf Club', value: 'Royal_Colombo_Golf_Club' },
  { label: 'Victoria Golf & Country Resort', value: 'Victoria_Golf_Country Resort' },
  { label: "Eagles' Heritage Golf Club", value: "Eagles'_Heritage_Golf_Club" },
  { label: 'Nuwara Eliya Golf Club', value: 'Nuwara_Eliya_Golf_Club' },
  { label: "Egal's Golf Resort", value: "Egal's_Golf_Resort" },
];

export default function BookingStep2Screen() {
  const [date, setDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [teeTime, setTeeTime] = useState(new Date());
  const [showTeeTime, setShowTeeTime] = useState(false);
  const [endTime, setEndTime] = useState(new Date());
  const [showEndTime, setShowEndTime] = useState(false);
  const [players, setPlayers] = useState(1);
  const [nonPlayers, setNonPlayers] = useState(0);
  const [golfcourt, setGolfcourt] = useState(GOLFCOURT_OPTIONS[0].value);
  const { width } = Dimensions.get('window');
  const router = useRouter();

  // ==========================
  // Handle Booking Submission
  // ==========================
  const handleNext = async () => {
    // Get Step 1 data from AsyncStorage
    const step1Data = await AsyncStorage.getItem('bookingStep1');
    if (!step1Data) {
      alert('Booking Step 1 data missing');
      return;
    }

    // Get token
    const token = await AsyncStorage.getItem('accessToken');
    if (!token) {
      alert('You must be logged in to book.');
      return;
    }

    // Prepare payload
    const bookingPayload = {
      ...JSON.parse(step1Data),
      golfcourt, // send name, not id
      date: date.toISOString().split('T')[0],
      time: teeTime.toTimeString().split(' ')[0],
      end_time: endTime.toTimeString().split(' ')[0],
      players_count: players,
      non_players_count: nonPlayers,
    };
    try {
      const result = await createBooking(bookingPayload, token);
      if (result.error) {
        alert(result.error);
      } else {
  alert('Booking created successfully!');
  router.push('/'); // go to home page
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create booking.');
    }
  };









  return (
          <View style={styles.bgContainer}>
            {/* Top green gradient background */}
            <LinearGradient
              colors={["#2ec25fff", "#0F7C6D"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientBg}
            />
            {/* Bottom green curve */}
            <LinearGradient
              colors={["#2ec25fff", "#0F7C6D"]}
              start={{ x: 1, y: 1 }}
              end={{ x: 0, y: 0 }}
              style={styles.bottomCurve}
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
                  {/* Golfcourt Picker */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>Golf Course</Text>
                    <View style={styles.inputWrapper}>
                      <FontAwesome name="flag" size={20} color="#aaa" style={styles.inputIcon} />
                      <View style={[styles.dropdownWrapper, { flex: 1, marginLeft: 4 }]}> 
                        <View style={styles.pickerInnerWrapper}>
                          <Picker
  selectedValue={golfcourt}
  onValueChange={setGolfcourt}
  style={styles.dropdown}
>
  {GOLFCOURT_OPTIONS.map(court => (
    <Picker.Item key={court.value} label={court.label} value={court.value} />
  ))}
</Picker>
                        </View>
                      </View>
                    </View>
                  </View>
                  {/* Date Picker */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>Date</Text>
                    <View style={styles.inputWrapper}>
                      <FontAwesome name="calendar" size={20} color="#aaa" style={styles.inputIcon} />
                      <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowDate(true)}>
                        <Text style={styles.inputText}>{date.toLocaleDateString()}</Text>
                      </TouchableOpacity>
                    </View>
                    {showDate && (
                      <DateTimePicker
                        value={date}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(_, selected) => {
                          setShowDate(false);
                          if (selected) setDate(selected);
                        }}
                      />
                    )}
                  </View>
                  {/* Tee Time Picker */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>Tee Time</Text>
                    <View style={styles.inputWrapper}>
                      <Ionicons name="time" size={20} color="#aaa" style={styles.inputIcon} />
                      <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowTeeTime(true)}>
                        <Text style={styles.inputText}>{teeTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                      </TouchableOpacity>
                    </View>
                    {showTeeTime && (
                      <DateTimePicker
                        value={teeTime}
                        mode="time"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(_, selected) => {
                          setShowTeeTime(false);
                          if (selected) setTeeTime(selected);
                        }}
                      />
                    )}
                  </View>
                  {/* End Time Picker */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>End Time</Text>
                    <View style={styles.inputWrapper}>
                      <Ionicons name="time-outline" size={20} color="#aaa" style={styles.inputIcon} />
                      <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowEndTime(true)}>
                        <Text style={styles.inputText}>{endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                      </TouchableOpacity>
                    </View>
                    {showEndTime && (
                      <DateTimePicker
                        value={endTime}
                        mode="time"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={(_, selected) => {
                          setShowEndTime(false);
                          if (selected) setEndTime(selected);
                        }}
                      />
                    )}
                  </View>
                  {/* Number of Players */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>Number of Players</Text>
                    <View style={styles.inputWrapper}>
                      <FontAwesome name="user" size={20} color="#aaa" style={styles.inputIcon} />
                      <View style={[styles.dropdownWrapper, { flex: 1, marginLeft: 4 }]}> 
                        <View style={styles.pickerInnerWrapper}>
                          <Picker
                            selectedValue={players}
                            onValueChange={setPlayers}
                            style={styles.dropdown}
                            itemStyle={styles.pickerItem}
                          >
                            {PLAYER_OPTIONS.map(num => (
                              <Picker.Item key={num} label={num.toString()} value={num} />
                            ))}
                          </Picker>
                        </View>
                      </View>
                    </View>
                  </View>
                  {/* Number of Non Players */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.groupLabel}>Number of Non Players</Text>
                    <View style={styles.inputWrapper}>
                      <FontAwesome name="user-o" size={20} color="#aaa" style={styles.inputIcon} />
                      <View style={[styles.dropdownWrapper, { flex: 1, marginLeft: 4 }]}> 
                        <View style={styles.pickerInnerWrapper}>
                          <Picker
                            selectedValue={nonPlayers}
                            onValueChange={setNonPlayers}
                            style={styles.dropdown}
                            itemStyle={styles.pickerItem}
                          >
                            {NON_PLAYER_OPTIONS.map(num => (
                              <Picker.Item key={num} label={num.toString()} value={num} />
                            ))}
                          </Picker>
                        </View>
                      </View>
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
  bgContainer: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    position: 'relative',
  },
  gradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '120%',
    height: 220,
    borderBottomRightRadius: 220,
    borderBottomLeftRadius: 0,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    zIndex: 0,
  },
  bottomCurve: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: '70%',
    height: 120,
    borderTopLeftRadius: 120,
    borderBottomRightRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 0,
    zIndex: 0,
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
    marginTop: 40,
    zIndex: 1,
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
  inputText: {
    flex: 1,
    fontSize: 16,
    color: '#222',
    height: 48,
    paddingVertical: 0,
    textAlignVertical: 'center',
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
  pickerInnerWrapper: {
    flex: 1,
    justifyContent: 'center',
    height: 48,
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
    backgroundColor: '#ffffffff',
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
    letterSpacing: 1,
  },

  groupLabel: {
    fontSize: 15,
    color: '#666',
    marginBottom: 6,
    marginLeft: 4,
    fontWeight: '500',
  },
});
