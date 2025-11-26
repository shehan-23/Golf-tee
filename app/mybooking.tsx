import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { api } from '../constants/api';
import OptimizedImage from './components/OptimizedImage';

interface Booking {
  id: string;
  date: string;
  time: string;
  duration_minutes: number;
  players_count: number;
  non_players_count: number;
  court_name?: string;
  golf_courts?: {
    court_name?: string;
  };
}

export const config = { headerShown: false };

export default function MyBookingScreen() {
  const router = useRouter();
  const { width } = Dimensions.get('window');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = await AsyncStorage.getItem('accessToken');
        if (!token) {
          setError('You must be logged in to view bookings.');
          setLoading(false);
          return;
        }
  const res = await fetch(api('/api/bookings'), {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Failed to fetch bookings');
        } else {
          setBookings(data.bookings || []);
        }
      } catch (err) {
        setError('Network error');
      }
      setLoading(false);
    };
    fetchBookings();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#e5e5e5' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <ScrollView contentContainerStyle={styles.outerScroll} keyboardShouldPersistTaps="handled">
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
          <Text style={styles.headerText}>My Booking</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#0F7C6D" style={{ marginTop: 32 }} />
          ) : error ? (
            <Text style={{ color: 'red', marginTop: 32 }}>{error}</Text>
          ) : bookings.length === 0 ? (
            <Text style={{ color: '#222', marginTop: 32 }}>No bookings found.</Text>
          ) : (
            bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={async (id: string) => {
                  if (!id) return;
                  setLoading(true);
                  setError(null);
                  try {
                    const token = await AsyncStorage.getItem('accessToken');
                    if (!token) {
                      setError('You must be logged in to cancel bookings.');
                      setLoading(false);
                      return;
                    }
                    const res = await fetch(api(`/api/bookings/cancel/${id}`),
                      {
                        method: 'DELETE',
                        headers: {
                          'Authorization': `Bearer ${token}`,
                          'Content-Type': 'application/json',
                        },
                      });
                    const data = await res.json();
                    if (!res.ok) {
                      setError(data.error || 'Failed to cancel booking');
                    } else {
                      setBookings(prev => prev.filter(b => b.id !== id));
                    }
                  } catch (err) {
                    setError('Network error');
                  }
                  setLoading(false);
                }}
              />
            ))
          )}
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
  headerText: {
    color: '#222',
    fontSize: 28,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  ticketCard: {
    backgroundColor: '#eafbe7',
    borderRadius: 24,
    width: '100%',
    padding: 20,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
  clubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  clubImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  clubName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  clubLocation: {
    fontSize: 13,
    color: '#444',
    fontStyle: 'italic',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoCol: {
    alignItems: 'flex-start',
    minWidth: 90,
  },
  infoLabel: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
  },
  infoValue: {
    fontSize: 15,
    color: '#222',
    fontWeight: 'bold',
  },
  dashedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dashedLine: {
    flex: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#43e97b',
    marginLeft: 8,
    marginRight: 8,
    borderRadius: 1,
    height: 0,
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    padding: 12,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 2,
  },
  cancelText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

// Memoized booking card to reduce re-renders
type BookingCardProps = {
  booking: Booking;
  onCancel: (id: string) => Promise<void> | void;
};

const BookingCard = React.memo(function _BookingCard({ booking, onCancel }: BookingCardProps) {
  const handleCancel = useCallback(() => {
    if (!booking.id) return;
    onCancel(booking.id);
  }, [booking.id, onCancel]);

  return (
    <View style={styles.ticketCard} key={booking.id}>
      <View style={styles.clubRow}>
        <OptimizedImage source={require('../assets/images/rcgl.webp')} style={styles.clubImage} />
        <View>
          <Text style={styles.clubName}>{booking.court_name || 'Golf Club'}</Text>
          <Text style={styles.clubLocation}>{booking.golf_courts?.court_name || ''}</Text>
        </View>
      </View>
      <View style={styles.infoRow}>
        <View style={styles.infoCol}><Text style={styles.infoLabel}>Date:</Text><Text style={styles.infoValue}>{booking.date}</Text></View>
        <View style={styles.infoCol}><Text style={styles.infoLabel}>Check-In:</Text><Text style={styles.infoValue}>{booking.time}</Text></View>
        <View style={styles.infoCol}><Text style={styles.infoLabel}>Duration:</Text><Text style={styles.infoValue}>{booking.duration_minutes} min</Text></View>
      </View>
      <View style={styles.infoRow}>
        <View style={styles.infoCol}><Text style={styles.infoLabel}>No. of Players:</Text><Text style={styles.infoValue}>{booking.players_count}</Text></View>
        <View style={styles.infoCol}><Text style={styles.infoLabel}>No. of Non Players:</Text><Text style={styles.infoValue}>{booking.non_players_count}</Text></View>
      </View>
      <View style={styles.dashedRow}>
        <Ionicons name="cut" size={18} color="#43e97b" style={{ marginLeft: 8 }} />
        <View style={styles.dashedLine} />
      </View>
      <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
        <Text style={styles.cancelText}>Cancel Booking</Text>
      </TouchableOpacity>
    </View>
  );
});

