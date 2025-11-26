import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, KeyboardAvoidingView, Linking, Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchWithTimeout } from '../constants/api';

const { width } = Dimensions.get('window');

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  created_at?: string;
  read?: boolean;
};

export default function NotificationScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [banner, setBanner] = React.useState<string | null>(null);

  const deleteNotification = React.useCallback(async (id: string) => {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      // Call backend to delete notification
      const res = await fetchWithTimeout(`/api/notifications/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setNotifications(prev => prev.filter(n => n.id !== id));
        setBanner('Removed');
      } else {
        setBanner('Failed to delete');
      }
    } catch {
      setBanner('Network error');
    }
    setTimeout(() => setBanner(null), 1000);
  }, []);

  const loadNotifications = React.useCallback(async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('accessToken');
      const res = await fetchWithTimeout('/api/notifications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setNotifications(Array.isArray(data.notifications) ? data.notifications : []);
    } catch (err) {
      setNotifications([]);
    }
    setLoading(false);
  }, []);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadNotifications();
    setRefreshing(false);
  }, [loadNotifications]);

  useFocusEffect(
    React.useCallback(() => {
      loadNotifications();
    }, [loadNotifications])
  );

  const sendTestNotification = React.useCallback(async () => {
    try {
      setSending(true);
      const token = await AsyncStorage.getItem('accessToken');
      const res = await fetchWithTimeout('/api/notifications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Test Notification',
          message: 'This is a test notification! Your notification system is working perfectly. 🎉',
        }),
      });
      const j = await res.json();
      if (res.ok) {
        setBanner('Test notification sent successfully!');
        await loadNotifications();
        setTimeout(() => setBanner(null), 2000);
      } else {
        setBanner(j.error || 'Failed to send notification');
        setTimeout(() => setBanner(null), 2500);
      }
    } catch (e) {
      setBanner('Network error');
      setTimeout(() => setBanner(null), 2500);
    } finally {
      setSending(false);
    }
  }, [loadNotifications]);

  const sendDemoEvent = React.useCallback(async () => {
    try {
      setSending(true);
      const token = await AsyncStorage.getItem('accessToken');
  const res = await fetchWithTimeout('/api/notifications/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Autumn Open 2025',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleString(),
          location: 'Royal Colombo Golf Club',
          description: '18-hole stroke play • prizes • brunch • register now to secure your spot!',
          ctaText: 'Learn More',
          ctaUrl: 'https://example.com/events/autumn-open-2025',
        }),
      });
      const j = await res.json();
      if (res.ok) {
        setBanner('Event announced successfully');
        await loadNotifications();
        setTimeout(() => setBanner(null), 2000);
      } else {
        setBanner(j.error || 'Failed to send event');
        setTimeout(() => setBanner(null), 2500);
      }
    } catch (e) {
      setBanner('Network error sending event');
      setTimeout(() => setBanner(null), 2500);
    } finally {
      setSending(false);
    }
  }, [loadNotifications]);

  return (
    <View style={styles.container}>
      {/* Top green curve */}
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#00C853", "#00796B"]} tintColor="#00C853" />}
        >
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>Notifications</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity style={styles.headerAction} onPress={sendTestNotification} disabled={sending}>
                  <Ionicons name="flask" size={16} color="#0F7C6D" style={{ marginRight: 6 }} />
                  <Text style={styles.headerActionText}>{sending ? '...' : 'Test'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerAction} onPress={sendDemoEvent} disabled={sending}>
                  <Ionicons name="megaphone" size={16} color="#0F7C6D" style={{ marginRight: 6 }} />
                  <Text style={styles.headerActionText}>{sending ? '...' : 'Event'}</Text>
                </TouchableOpacity>
              </View>
            </View>
            {banner ? (
              <View style={styles.infoBanner}><Text style={styles.infoBannerText}>{banner}</Text></View>
            ) : null}
            {loading ? (
              <Text style={styles.subtitle}>Loading...</Text>
            ) : notifications.length === 0 ? (
              <Text style={styles.subtitle}>You have no notifications.</Text>
            ) : (
              <View style={{ width: '100%' }}>
                {notifications.slice(-2).map((n) => {
                  // Parse special EVENT notifications: EVENT|date|location|description|ctaText|ctaUrl
                  let isEvent = false;
                  let event = { date: '', location: '', description: '', ctaText: '', ctaUrl: '' };
                  if (typeof n.message === 'string' && n.message.startsWith('EVENT|')) {
                    isEvent = true;
                    const parts = n.message.split('|');
                    event = {
                      date: parts[1] || '',
                      location: parts[2] || '',
                      description: parts[3] || '',
                      ctaText: parts[4] || '',
                      ctaUrl: parts[5] || '',
                    };
                  }

                  return (
                    <View key={n.id} style={[styles.notificationItem, isEvent && styles.eventItem]}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4, justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flexShrink: 1 }}>
                          <Ionicons name={isEvent ? 'golf' : n.read ? 'notifications-outline' : 'notifications'} size={18} color={isEvent ? '#2E7D32' : n.read ? '#888' : '#0F7C6D'} style={{ marginRight: 8 }} />
                          <Text style={[styles.notificationTitle, isEvent && styles.eventTitle]} numberOfLines={1}>
                            {n.title}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => deleteNotification(n.id)} style={styles.removeBtn} accessibilityLabel="Remove notification" hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}>
                          <Ionicons name="close" size={18} color="rgba(0,0,0,0.6)" />
                        </TouchableOpacity>
                      </View>
                      {isEvent ? (
                        <View style={{ width: '100%' }}>
                          <Text style={styles.eventMeta}>📅 {event.date}   📍 {event.location}</Text>
                          <Text style={styles.eventDesc}>{event.description}</Text>
                          {!!event.ctaText && !!event.ctaUrl && (
                            <TouchableOpacity style={styles.eventCta} onPress={() => Linking.openURL(event.ctaUrl)}>
                              <Text style={styles.eventCtaText}>{event.ctaText}</Text>
                            </TouchableOpacity>
                          )}
                        </View>
                      ) : (
                        <Text style={styles.notificationMessage}>{n.message}</Text>
                      )}
                      {n.created_at ? (
                        <Text style={styles.notificationTime}>{new Date(n.created_at).toLocaleString()}</Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            )}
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
  topCurve: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    zIndex: 1,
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
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6FFF3',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  headerActionText: {
    color: '#0F7C6D',
    fontWeight: '700',
    fontSize: 12,
  },
  infoBanner: {
    width: '100%',
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  infoBannerText: {
    color: '#2E7D32',
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center',
  },
  notificationItem: {
    width: '100%',
    backgroundColor: '#F8FDFB',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0F2F1',
  },
  removeBtn: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F7C6D',
  },
  eventItem: {
    backgroundColor: '#F1FFF6',
    borderColor: '#B2DFDB',
  },
  eventTitle: {
    color: '#2E7D32',
  },
  eventMeta: {
    fontSize: 12,
    color: '#2E7D32',
    marginBottom: 6,
    fontWeight: '600',
  },
  eventDesc: {
    fontSize: 13,
    color: '#2E3A2E',
    marginBottom: 8,
  },
  eventCta: {
    alignSelf: 'flex-start',
    backgroundColor: '#2E7D32',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  eventCtaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  notificationMessage: {
    fontSize: 13,
    color: '#333',
    marginTop: 4,
  },
  notificationTime: {
    fontSize: 11,
    color: '#888',
    marginTop: 6,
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
